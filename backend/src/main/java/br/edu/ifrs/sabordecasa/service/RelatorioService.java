package br.edu.ifrs.sabordecasa.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import br.edu.ifrs.sabordecasa.dto.LucroMensal;
import br.edu.ifrs.sabordecasa.dto.ResumoPeriodo;
import br.edu.ifrs.sabordecasa.dto.TotalPorCategoria;
import br.edu.ifrs.sabordecasa.dto.TotalPorCliente;
import br.edu.ifrs.sabordecasa.dto.TotalPorProduto;
import br.edu.ifrs.sabordecasa.exception.CodigoErro;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;
import br.edu.ifrs.sabordecasa.model.Custo;
import br.edu.ifrs.sabordecasa.model.Venda;
import br.edu.ifrs.sabordecasa.repository.CustoRepository;
import br.edu.ifrs.sabordecasa.repository.VendaRepository;

@Service
public class RelatorioService {

    private final VendaRepository vendaRepository;
    private final CustoRepository custoRepository;

    public RelatorioService(VendaRepository vendaRepository, CustoRepository custoRepository) {
        this.vendaRepository = vendaRepository;
        this.custoRepository = custoRepository;
    }

    public ResumoPeriodo resumo(LocalDate inicio, LocalDate fim) {
        validarPeriodo(inicio, fim);

        BigDecimal vendido = zeroSeNulo(vendaRepository.somarPorPeriodo(inicio, fim));
        BigDecimal gasto = zeroSeNulo(custoRepository.somarPorPeriodo(inicio, fim));

        return new ResumoPeriodo(vendido, gasto, vendido.subtract(gasto));
    }

    public List<TotalPorCategoria> custosPorCategoria(LocalDate inicio, LocalDate fim) {
        validarPeriodo(inicio, fim);
        return custoRepository.somarPorCategoria(inicio, fim);
    }

    public List<TotalPorCliente> vendasPorCliente(LocalDate inicio, LocalDate fim) {
        validarPeriodo(inicio, fim);
        return vendaRepository.somarPorCliente(inicio, fim);
    }

    public List<TotalPorProduto> produtosMaisVendidos(LocalDate inicio, LocalDate fim) {
        validarPeriodo(inicio, fim);
        return vendaRepository.somarPorProduto(inicio, fim);
    }

    public List<Venda> vendasNaoPagas() {
        return vendaRepository.findByPagoFalseOrderByDataVendaAsc();
    }

    public List<LucroMensal> lucroPorMes(LocalDate inicio, LocalDate fim) {
        validarPeriodo(inicio, fim);

        Map<YearMonth, BigDecimal> vendas = vendaRepository.findByDataVendaBetween(inicio, fim).stream()
                .collect(Collectors.groupingBy(
                        v -> YearMonth.from(v.getDataVenda()),
                        Collectors.reducing(BigDecimal.ZERO, Venda::getValorTotal, BigDecimal::add)));

        Map<YearMonth, BigDecimal> custos = custoRepository.findByDataCompraBetween(inicio, fim).stream()
                .collect(Collectors.groupingBy(
                        c -> YearMonth.from(c.getDataCompra()),
                        Collectors.reducing(BigDecimal.ZERO, Custo::getValorTotal, BigDecimal::add)));

        TreeSet<YearMonth> meses = new TreeSet<>(vendas.keySet());
        meses.addAll(custos.keySet());

        List<LucroMensal> resultado = new ArrayList<>();
        BigDecimal acumulado = BigDecimal.ZERO;

        for (YearMonth mes : meses) {
            BigDecimal v = vendas.getOrDefault(mes, BigDecimal.ZERO);
            BigDecimal c = custos.getOrDefault(mes, BigDecimal.ZERO);
            BigDecimal lucro = v.subtract(c);
            acumulado = acumulado.add(lucro);

            resultado.add(new LucroMensal(mes.toString(), v, c, lucro, acumulado));
        }

        return resultado;
    }

    private void validarPeriodo(LocalDate inicio, LocalDate fim) {
        if (inicio.isAfter(fim)) {
            throw new RegraNegocioException(CodigoErro.INVALID_PERIOD);
        }
    }

    private BigDecimal zeroSeNulo(BigDecimal valor) {
        return valor == null ? BigDecimal.ZERO : valor;
    }
}
