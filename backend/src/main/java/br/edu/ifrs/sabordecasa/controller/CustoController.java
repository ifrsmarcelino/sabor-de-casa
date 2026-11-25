package br.edu.ifrs.sabordecasa.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifrs.sabordecasa.model.Custo;
import br.edu.ifrs.sabordecasa.service.CustoService;

@RestController
@RequestMapping("/api/custos")
public class CustoController {

    private final CustoService custoService;

    public CustoController(CustoService custoService) {
        this.custoService = custoService;
    }

    @GetMapping
    public List<Custo> listar() {
        return custoService.listar();
    }

    @GetMapping("/{id}")
    public Custo buscar(@PathVariable Long id) {
        return custoService.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Custo cadastrar(@RequestBody Custo custo) {
        return custoService.cadastrar(custo);
    }

    @PutMapping("/{id}")
    public Custo atualizar(@PathVariable Long id, @RequestBody Custo custo) {
        return custoService.atualizar(id, custo);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        custoService.excluir(id);
    }
}
