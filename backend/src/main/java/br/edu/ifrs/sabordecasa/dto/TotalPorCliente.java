package br.edu.ifrs.sabordecasa.dto;

import java.math.BigDecimal;

public record TotalPorCliente(Long clienteId, String cliente, BigDecimal total) {
}
