package br.edu.ifrs.sabordecasa.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import br.edu.ifrs.sabordecasa.exception.NaoEncontradoException;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;
import br.edu.ifrs.sabordecasa.model.Venda;
import br.edu.ifrs.sabordecasa.repository.VendaRepository;

@Service
public class VendaService {

    private final VendaRepository vendaRepository;
    private final ClienteService clienteService;

    public VendaService(VendaRepository vendaRepository, ClienteService clienteService) {
        this.vendaRepository = vendaRepository;
        this.clienteService = clienteService;
    }

    public List<Venda> listar() {
        return vendaRepository.findAllByOrderByDataVendaDesc();
    }

    public Venda buscar(Long id) {
        return vendaRepository.findById(id)
                .orElseThrow(() -> new NaoEncontradoException("Venda não encontrada"));
    }

    public Venda cadastrar(Venda venda) {
        venda.setId(null);
        validar(venda);
        return vendaRepository.save(venda);
    }

    public Venda atualizar(Long id, Venda venda) {
        buscar(id);
        venda.setId(id);
        validar(venda);
        return vendaRepository.save(venda);
    }

    public void excluir(Long id) {
        buscar(id);
        vendaRepository.deleteById(id);
    }

    public Venda marcarComoPaga(Long id) {
        Venda venda = buscar(id);

        if (venda.isPago()) {
            throw new RegraNegocioException("Esta venda já está paga");
        }

        venda.setPago(true);
        return vendaRepository.save(venda);
    }

    private void validar(Venda venda) {
        if (venda.getCliente() == null || venda.getCliente().getId() == null) {
            throw new RegraNegocioException("Informe o cliente");
        }

        venda.setCliente(clienteService.buscar(venda.getCliente().getId()));

        if (venda.getProduto() == null) {
            throw new RegraNegocioException("O produto é obrigatório");
        }

        if (venda.getDataVenda() == null) {
            venda.setDataVenda(LocalDate.now());
        }

        if (venda.getQuantidade() == null) {
            venda.setQuantidade(1);
        }

        venda.calcularValores();
    }
}
