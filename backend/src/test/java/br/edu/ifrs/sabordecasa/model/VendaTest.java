package br.edu.ifrs.sabordecasa.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;

class VendaTest {

    private Venda venda(Integer quantidade, String unitario, String total) {
        Venda venda = new Venda();
        venda.setQuantidade(quantidade);
        venda.setValorUnitario(unitario == null ? null : new BigDecimal(unitario));
        venda.setValorTotal(total == null ? null : new BigDecimal(total));
        venda.calcularValores();
        return venda;
    }

    @Test
    void calculaTotalAPartirDoUnitario() {
        assertEquals(new BigDecimal("36.00"), venda(3, "12", null).getValorTotal());
    }

    @Test
    void calculaUnitarioAPartirDoTotal() {
        assertEquals(new BigDecimal("12.50"), venda(2, null, "25").getValorUnitario());
    }

    @Test
    void exigeQuantidadePositiva() {
        assertThrows(RegraNegocioException.class, () -> venda(0, "10", null));
    }
}
