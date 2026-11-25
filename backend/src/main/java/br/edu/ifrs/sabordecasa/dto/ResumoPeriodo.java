package br.edu.ifrs.sabordecasa.dto;

import java.math.BigDecimal;

public record ResumoPeriodo(BigDecimal totalVendido, BigDecimal totalGasto, BigDecimal lucro) {
}
