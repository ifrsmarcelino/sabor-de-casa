package br.edu.ifrs.sabordecasa.model;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;

class CustoTest {

    private Custo custo(String quantidade, Unidade unidade, String unitario, String total) {
        Custo custo = new Custo();
        custo.setQuantidade(new BigDecimal(quantidade));
        custo.setUnidade(unidade);
        custo.setValorUnitario(unitario == null ? null : new BigDecimal(unitario));
        custo.setValorTotal(total == null ? null : new BigDecimal(total));
        custo.calcularValores();
        return custo;
    }

    @Test
    void calculaTotalComPrecoPorQuiloEQuantidadeEmGramas() {
        Custo custo = custo("350", Unidade.GRAMA, "45", null);

        assertEquals(new BigDecimal("15.75"), custo.getValorTotal());
    }

    @Test
    void calculaUnitarioPorQuiloAPartirDoTotal() {
        Custo custo = custo("120", Unidade.GRAMA, null, "4");

        assertEquals(new BigDecimal("33.33"), custo.getValorUnitario());
    }

    @Test
    void calculaTotalParaUnidadesSemConversao() {
        Custo custo = custo("5", Unidade.PACOTE, "6", null);

        assertEquals(new BigDecimal("30.00"), custo.getValorTotal());
    }

    @Test
    void totalPrevaleceQuandoAmbosSaoInformados() {
        Custo custo = custo("2", Unidade.QUILO, "999", "20");

        assertEquals(new BigDecimal("20.00"), custo.getValorTotal());
        assertEquals(new BigDecimal("10.00"), custo.getValorUnitario());
    }

    @Test
    void exigeUnitarioOuTotal() {
        assertThrows(RegraNegocioException.class,
                () -> custo("1", Unidade.UNIDADE, null, null));
    }

    @Test
    void rejeitaUnitarioNegativo() {
        assertThrows(RegraNegocioException.class,
                () -> custo("1", Unidade.UNIDADE, "-1", "10"));
    }
}
