package br.edu.ifrs.sabordecasa.model;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import br.edu.ifrs.sabordecasa.exception.CodigoErro;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;

@Entity
@Table(name = "custos")
public class Custo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String produto;

    private BigDecimal quantidade;

    @Column(name = "data_compra")
    private LocalDate dataCompra;

    @Enumerated(EnumType.STRING)
    private Unidade unidade;

    @Column(name = "local_compra")
    private String localCompra;

    // Opcional
    @Column(name = "valor_unitario")
    private BigDecimal valorUnitario;

    @Column(name = "valor_total")
    private BigDecimal valorTotal;

    @Enumerated(EnumType.STRING)
    private Categoria categoria;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getProduto() {
        return produto;
    }

    public void setProduto(String produto) {
        this.produto = produto;
    }

    public BigDecimal getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(BigDecimal quantidade) {
        this.quantidade = quantidade;
    }

    public LocalDate getDataCompra() {
        return dataCompra;
    }

    public void setDataCompra(LocalDate dataCompra) {
        this.dataCompra = dataCompra;
    }

    public Unidade getUnidade() {
        return unidade;
    }

    public void setUnidade(Unidade unidade) {
        this.unidade = unidade;
    }

    public String getLocalCompra() {
        return localCompra;
    }

    public void setLocalCompra(String localCompra) {
        this.localCompra = localCompra;
    }

    public BigDecimal getValorUnitario() {
        return valorUnitario;
    }

    public void setValorUnitario(BigDecimal valorUnitario) {
        this.valorUnitario = valorUnitario;
    }

    public BigDecimal getValorTotal() {
        return valorTotal;
    }

    public void setValorTotal(BigDecimal valorTotal) {
        this.valorTotal = valorTotal;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }

    public void calcularValores() {
        if (quantidade == null || quantidade.signum() <= 0) {
            throw new RegraNegocioException(CodigoErro.QUANTITY_NOT_POSITIVE);
        }

        if (unidade == null) {
            throw new RegraNegocioException(CodigoErro.COST_UNIT_REQUIRED);
        }

        if (valorUnitario != null && valorUnitario.signum() < 0) {
            throw new RegraNegocioException(CodigoErro.UNIT_PRICE_NEGATIVE);
        }

        if (valorTotal != null && valorTotal.signum() < 0) {
            throw new RegraNegocioException(CodigoErro.TOTAL_PRICE_NEGATIVE);
        }

        BigDecimal quantidadeBase = quantidade.multiply(unidade.getFator());

        if (valorTotal != null) {
            valorTotal = valorTotal.setScale(2, RoundingMode.HALF_UP);
            valorUnitario = valorTotal.divide(quantidadeBase, 2, RoundingMode.HALF_UP);
        } else if (valorUnitario != null) {
            valorUnitario = valorUnitario.setScale(2, RoundingMode.HALF_UP);
            valorTotal = valorUnitario.multiply(quantidadeBase).setScale(2, RoundingMode.HALF_UP);
        } else {
            throw new RegraNegocioException(CodigoErro.PRICE_REQUIRED);
        }
    }
}
