package br.edu.ifrs.sabordecasa.dto;

import java.math.BigDecimal;

import br.edu.ifrs.sabordecasa.model.Categoria;

public record TotalPorCategoria(Categoria categoria, BigDecimal total) {
}
