package br.edu.ifrs.sabordecasa.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifrs.sabordecasa.model.Venda;

public interface VendaRepository extends JpaRepository<Venda, Long> {
}
