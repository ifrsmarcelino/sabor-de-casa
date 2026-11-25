package br.edu.ifrs.sabordecasa.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import br.edu.ifrs.sabordecasa.dto.TotalPorCliente;
import br.edu.ifrs.sabordecasa.dto.TotalPorProduto;
import br.edu.ifrs.sabordecasa.model.Venda;

public interface VendaRepository extends JpaRepository<Venda, Long> {

    boolean existsByClienteId(Long clienteId);

    List<Venda> findAllByOrderByDataVendaDesc();

    List<Venda> findByDataVendaBetween(LocalDate inicio, LocalDate fim);

    List<Venda> findByPagoFalseOrderByDataVendaAsc();

    @Query("select sum(v.valorTotal) from Venda v where v.dataVenda between :inicio and :fim")
    BigDecimal somarPorPeriodo(LocalDate inicio, LocalDate fim);

    @Query("""
            select new br.edu.ifrs.sabordecasa.dto.TotalPorCliente(v.cliente.id, v.cliente.nome, sum(v.valorTotal))
            from Venda v
            where v.dataVenda between :inicio and :fim
            group by v.cliente.id, v.cliente.nome
            order by sum(v.valorTotal) desc
            """)
    List<TotalPorCliente> somarPorCliente(LocalDate inicio, LocalDate fim);

    @Query("""
            select new br.edu.ifrs.sabordecasa.dto.TotalPorProduto(v.produto, sum(v.quantidade), sum(v.valorTotal))
            from Venda v
            where v.dataVenda between :inicio and :fim
            group by v.produto
            order by sum(v.valorTotal) desc
            """)
    List<TotalPorProduto> somarPorProduto(LocalDate inicio, LocalDate fim);
}
