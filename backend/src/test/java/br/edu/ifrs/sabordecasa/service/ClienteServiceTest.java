package br.edu.ifrs.sabordecasa.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.Optional;

import org.junit.jupiter.api.Test;

import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;
import br.edu.ifrs.sabordecasa.model.Cliente;
import br.edu.ifrs.sabordecasa.repository.ClienteRepository;
import br.edu.ifrs.sabordecasa.repository.VendaRepository;

class ClienteServiceTest {

    private final ClienteRepository clienteRepository = mock(ClienteRepository.class);
    private final VendaRepository vendaRepository = mock(VendaRepository.class);
    private final ClienteService service = new ClienteService(clienteRepository, vendaRepository);

    private Cliente cliente(String nome, String telefone) {
        Cliente cliente = new Cliente();
        cliente.setNome(nome);
        cliente.setTelefone(telefone);
        return cliente;
    }

    @Test
    void salvaTelefoneSomenteComDigitos() {
        when(clienteRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        Cliente salvo = service.cadastrar(cliente("  Maria ", "(54) 99999-1234"));

        assertEquals("Maria", salvo.getNome());
        assertEquals("54999991234", salvo.getTelefone());
    }

    @Test
    void rejeitaTelefoneSemDdd() {
        assertThrows(RegraNegocioException.class, () -> service.cadastrar(cliente("Maria", "99999-1234")));
    }

    @Test
    void naoExcluiClienteComVendas() {
        when(clienteRepository.findById(1L)).thenReturn(Optional.of(cliente("Maria", "54999991234")));
        when(vendaRepository.existsByClienteId(1L)).thenReturn(true);

        assertThrows(RegraNegocioException.class, () -> service.excluir(1L));
    }
}
