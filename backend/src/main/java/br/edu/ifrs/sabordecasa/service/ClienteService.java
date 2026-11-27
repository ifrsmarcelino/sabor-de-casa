package br.edu.ifrs.sabordecasa.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.edu.ifrs.sabordecasa.exception.CodigoErro;
import br.edu.ifrs.sabordecasa.exception.NaoEncontradoException;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;
import br.edu.ifrs.sabordecasa.model.Cliente;
import br.edu.ifrs.sabordecasa.repository.ClienteRepository;
import br.edu.ifrs.sabordecasa.repository.VendaRepository;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final VendaRepository vendaRepository;

    public ClienteService(ClienteRepository clienteRepository, VendaRepository vendaRepository) {
        this.clienteRepository = clienteRepository;
        this.vendaRepository = vendaRepository;
    }

    public List<Cliente> listar() {
        return clienteRepository.findAllByOrderByNomeAsc();
    }

    public Cliente buscar(Long id) {
        return clienteRepository.findById(id)
                .orElseThrow(() -> new NaoEncontradoException(CodigoErro.CUSTOMER_NOT_FOUND));
    }

    public Cliente cadastrar(Cliente cliente) {
        cliente.setId(null);
        validar(cliente);
        return clienteRepository.save(cliente);
    }

    public Cliente atualizar(Long id, Cliente cliente) {
        buscar(id);
        cliente.setId(id);
        validar(cliente);
        return clienteRepository.save(cliente);
    }

    public void excluir(Long id) {
        buscar(id);

        if (vendaRepository.existsByClienteId(id)) {
            throw new RegraNegocioException(CodigoErro.CUSTOMER_HAS_SALES);
        }

        clienteRepository.deleteById(id);
    }

    private void validar(Cliente cliente) {
        if (cliente.getNome() == null || cliente.getNome().isBlank()) {
            throw new RegraNegocioException(CodigoErro.CUSTOMER_NAME_REQUIRED);
        }

        cliente.setNome(cliente.getNome().trim());

        String telefone = cliente.getTelefone() == null ? "" : cliente.getTelefone().replaceAll("\\D", "");

        if (telefone.length() < 10 || telefone.length() > 11) {
            throw new RegraNegocioException(CodigoErro.CUSTOMER_PHONE_INVALID);
        }

        cliente.setTelefone(telefone);
    }
}
