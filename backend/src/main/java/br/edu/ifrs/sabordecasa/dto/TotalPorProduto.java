package br.edu.ifrs.sabordecasa.dto;

import java.math.BigDecimal;

import br.edu.ifrs.sabordecasa.model.Produto;

public record TotalPorProduto(Produto produto, Long quantidade, BigDecimal total) {
}
