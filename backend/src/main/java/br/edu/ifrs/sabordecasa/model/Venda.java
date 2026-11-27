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
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import br.edu.ifrs.sabordecasa.exception.CodigoErro;
import br.edu.ifrs.sabordecasa.exception.RegraNegocioException;

@Entity
@Table(name = "vendas")
public class Venda {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "data_venda")
    private LocalDate dataVenda;

    @ManyToOne
    @JoinColumn(name = "cliente_id")
    private Cliente cliente;

    @Enumerated(EnumType.STRING)
    private Produto produto;

    private Integer quantidade;

    // Opcional
    @Column(name = "valor_unitario")
    private BigDecimal valorUnitario;

    @Column(name = "valor_total")
    private BigDecimal valorTotal;

    private boolean pago;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDataVenda() {
        return dataVenda;
    }

    public void setDataVenda(LocalDate dataVenda) {
        this.dataVenda = dataVenda;
    }

    public Cliente getCliente() {
        return cliente;
    }

    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }

    public Produto getProduto() {
        return produto;
    }

    public void setProduto(Produto produto) {
        this.produto = produto;
    }

    public Integer getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(Integer quantidade) {
        this.quantidade = quantidade;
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

    public boolean isPago() {
        return pago;
    }

    public void setPago(boolean pago) {
        this.pago = pago;
    }

    public void calcularValores() {
        if (quantidade == null || quantidade <= 0) {
            throw new RegraNegocioException(CodigoErro.QUANTITY_NOT_POSITIVE);
        }

        if (valorUnitario != null && valorUnitario.signum() < 0) {
            throw new RegraNegocioException(CodigoErro.UNIT_PRICE_NEGATIVE);
        }

        if (valorTotal != null && valorTotal.signum() < 0) {
            throw new RegraNegocioException(CodigoErro.TOTAL_PRICE_NEGATIVE);
        }

        BigDecimal qtd = BigDecimal.valueOf(quantidade);

        if (valorTotal != null) {
            valorTotal = valorTotal.setScale(2, RoundingMode.HALF_UP);
            valorUnitario = valorTotal.divide(qtd, 2, RoundingMode.HALF_UP);
        } else if (valorUnitario != null) {
            valorUnitario = valorUnitario.setScale(2, RoundingMode.HALF_UP);
            valorTotal = valorUnitario.multiply(qtd).setScale(2, RoundingMode.HALF_UP);
        } else {
            throw new RegraNegocioException(CodigoErro.PRICE_REQUIRED);
        }
    }
}
