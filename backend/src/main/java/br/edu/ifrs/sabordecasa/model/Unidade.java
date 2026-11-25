package br.edu.ifrs.sabordecasa.model;

import java.math.BigDecimal;

public enum Unidade {
    UNIDADE("un", "un", "1"),
    DUZIA("dz", "dz", "1"),
    PACOTE("pct", "pct", "1"),
    CAIXA("cx", "cx", "1"),
    QUILO("kg", "kg", "1"),
    GRAMA("g", "kg", "0.001"),
    LITRO("l", "l", "1"),
    MILILITRO("ml", "l", "0.001");

    private final String sigla;
    private final String unidadePreco;
    private final BigDecimal fator;

    Unidade(String sigla, String unidadePreco, String fator) {
        this.sigla = sigla;
        this.unidadePreco = unidadePreco;
        this.fator = new BigDecimal(fator);
    }

    public String getSigla() {
        return sigla;
    }

    public String getUnidadePreco() {
        return unidadePreco;
    }

    public BigDecimal getFator() {
        return fator;
    }
}
