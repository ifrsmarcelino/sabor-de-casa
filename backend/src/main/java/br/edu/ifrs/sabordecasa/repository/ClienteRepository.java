package br.edu.ifrs.sabordecasa.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifrs.sabordecasa.model.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
}
