package br.edu.ifrs.sabordecasa.exception;

public class NaoEncontradoException extends RuntimeException {

    private final CodigoErro codigo;

    public NaoEncontradoException(CodigoErro codigo) {
        super(codigo.name());
        this.codigo = codigo;
    }

    public CodigoErro getCodigo() {
        return codigo;
    }
}
