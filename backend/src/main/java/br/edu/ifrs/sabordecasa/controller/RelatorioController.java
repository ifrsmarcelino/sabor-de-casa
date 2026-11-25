package br.edu.ifrs.sabordecasa.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifrs.sabordecasa.dto.LucroMensal;
import br.edu.ifrs.sabordecasa.dto.ResumoPeriodo;
import br.edu.ifrs.sabordecasa.dto.TotalPorCategoria;
import br.edu.ifrs.sabordecasa.dto.TotalPorCliente;
import br.edu.ifrs.sabordecasa.dto.TotalPorProduto;
import br.edu.ifrs.sabordecasa.model.Venda;
import br.edu.ifrs.sabordecasa.service.RelatorioService;

@RestController
@RequestMapping("/api/relatorios")
public class RelatorioController {

    private final RelatorioService relatorioService;

    public RelatorioController(RelatorioService relatorioService) {
        this.relatorioService = relatorioService;
    }

    @GetMapping("/resumo")
    public ResumoPeriodo resumo(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return relatorioService.resumo(inicio, fim);
    }

    @GetMapping("/custos-por-categoria")
    public List<TotalPorCategoria> custosPorCategoria(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return relatorioService.custosPorCategoria(inicio, fim);
    }

    @GetMapping("/vendas-por-cliente")
    public List<TotalPorCliente> vendasPorCliente(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return relatorioService.vendasPorCliente(inicio, fim);
    }

    @GetMapping("/produtos-mais-vendidos")
    public List<TotalPorProduto> produtosMaisVendidos(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return relatorioService.produtosMaisVendidos(inicio, fim);
    }

    @GetMapping("/lucro-por-mes")
    public List<LucroMensal> lucroPorMes(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        return relatorioService.lucroPorMes(inicio, fim);
    }

    @GetMapping("/vendas-nao-pagas")
    public List<Venda> vendasNaoPagas() {
        return relatorioService.vendasNaoPagas();
    }
}
