package br.edu.ifrs.sabordecasa.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifrs.sabordecasa.model.Custo;

public interface CustoRepository extends JpaRepository<Custo, Long> {
}
