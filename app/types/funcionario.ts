export interface Funcionario {
  id: number
  nome: string
  cargo: string
  endereco: string | null
  email: string | null
  salario: number
}

export interface FuncionarioResponse {
  data: Funcionario[] | null
  error: any
}
