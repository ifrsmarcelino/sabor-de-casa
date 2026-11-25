package br.edu.ifrs.sabordecasa.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import br.edu.ifrs.sabordecasa.exception.NaoEncontradoException;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;
import br.edu.ifrs.sabordecasa.model.Custo;
import br.edu.ifrs.sabordecasa.repository.CustoRepository;

@Service
public class CustoService {

    private final CustoRepository custoRepository;

    public CustoService(CustoRepository custoRepository) {
        this.custoRepository = custoRepository;
    }

    public List<Custo> listar() {
        return custoRepository.findAllByOrderByDataCompraDesc();
    }

    public Custo buscar(Long id) {
        return custoRepository.findById(id)
                .orElseThrow(() -> new NaoEncontradoException("Custo não encontrado"));
    }

    public Custo cadastrar(Custo custo) {
        custo.setId(null);
        validar(custo);
        return custoRepository.save(custo);
    }

    public Custo atualizar(Long id, Custo custo) {
        buscar(id);
        custo.setId(id);
        validar(custo);
        return custoRepository.save(custo);
    }

    public void excluir(Long id) {
        buscar(id);
        custoRepository.deleteById(id);
    }

    private void validar(Custo custo) {
        if (custo.getProduto() == null || custo.getProduto().isBlank()) {
            throw new RegraNegocioException("O produto é obrigatório");
        }

        if (custo.getLocalCompra() == null || custo.getLocalCompra().isBlank()) {
            throw new RegraNegocioException("O local da compra é obrigatório");
        }

        if (custo.getCategoria() == null) {
            throw new RegraNegocioException("A categoria é obrigatória");
        }

        custo.setProduto(custo.getProduto().trim());
        custo.setLocalCompra(custo.getLocalCompra().trim());

        if (custo.getDataCompra() == null) {
            custo.setDataCompra(LocalDate.now());
        }

        custo.calcularValores();
    }
}
