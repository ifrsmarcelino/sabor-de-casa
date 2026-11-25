package br.edu.ifrs.sabordecasa.repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import br.edu.ifrs.sabordecasa.dto.TotalPorCategoria;
import br.edu.ifrs.sabordecasa.model.Custo;

public interface CustoRepository extends JpaRepository<Custo, Long> {

    List<Custo> findAllByOrderByDataCompraDesc();

    List<Custo> findByDataCompraBetween(LocalDate inicio, LocalDate fim);

    @Query("select sum(c.valorTotal) from Custo c where c.dataCompra between :inicio and :fim")
    BigDecimal somarPorPeriodo(LocalDate inicio, LocalDate fim);

    @Query("""
            select new br.edu.ifrs.sabordecasa.dto.TotalPorCategoria(c.categoria, sum(c.valorTotal))
            from Custo c
            where c.dataCompra between :inicio and :fim
            group by c.categoria
            order by sum(c.valorTotal) desc
            """)
    List<TotalPorCategoria> somarPorCategoria(LocalDate inicio, LocalDate fim);
}
