package br.edu.ifrs.sabordecasa.dto;

import java.math.BigDecimal;

public record LucroMensal(String mes, BigDecimal vendas, BigDecimal custos,
                          BigDecimal lucro, BigDecimal lucroAcumulado) {
}
