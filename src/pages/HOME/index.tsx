import { useState, useEffect } from 'react'
import { Container } from "../../components/Container"
import { BotaoPadrao } from "../../components/BotaoPadrao"
import { InputPadrao } from "../../components/InputPadrao"
import iconEdit from '../../assets/iconEdit.png'
import styles from './style.module.css'


export function Home(){
    const [nomeCurso, setNomeCurso] = useState('')
    const [periodoCurso, setPeriodoCurso] = useState('')
    const [BuscaCurso, setBuscarCurso] = useState('')
    const [cursos, setCursos] = useState([])

    useEffect(() => {
        carregarCursos()
    }, [])

    const carregarCursos = async () => {
        try {
            const response = await fetch('http://localhost:4000/api/cursos')
            if (response.ok) {
                const dados = await response.json()
                setCursos(dados)
            }
        } catch (error) {
            console.error('Erro ao carregar cursos:', error)
        }
    }

    const cadastrarCurso = async () => {
        if (!nomeCurso.trim() || !periodoCurso.trim()) {
            alert('Preencha todos os campos!')
            return
        }
        try {
            const response = await fetch('http://localhost:4000/api/cursos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome: nomeCurso, periodo: periodoCurso })
            })
            if (response.ok) {
                alert('Curso cadastrado com sucesso!')
                setNomeCurso('')
                setPeriodoCurso('')
                carregarCursos() // recarrega a lista
            } else {
                alert('Erro ao cadastrar curso')
            }
        } catch (error) {
            alert('Erro de conexão')
        }
    }

    return(
        <>
        <h1>Página de cursos</h1>
        <Container>
            

        <div className={styles.card}>
            <h2>Cadastrar novo curso</h2>
            <label className={styles.field}>
                
                <InputPadrao
                    type="text"
                    placeholder="Nome do curso:" 
                    value={nomeCurso}
                    onChange={(e) => setNomeCurso(e.target.value)}
                    list="cursos"
                />
            </label>

            <datalist id="cursos">
                <option value="Informática" />
                <option value="Administração" />
                <option value="Contabilidade" />
                <option value="Enfermagem" />
                <option value="Direito" />
                <option value="Engenharia Civil" />
                <option value="Psicologia" />
                <option value="Educação Física" />
                <option value="Turismo" />
                <option value="Marketing" />
            </datalist>

            <label className={styles.field}>
                    
                <select
                    className={styles.select}
                    value={periodoCurso}
                    onChange={(e) => setPeriodoCurso(e.target.value)}
                ><option value="" disabled selected hidden>Escolha o período:</option>
                    <option value="MATUTINO">MATUTINO</option>
                    <option value="VESPERTINO">VESPERTINO</option>
                    <option value="NOTURNO">NOTURNO</option>
                    <option value="INTEGRAL">INTEGRAL</option>
                </select>
            </label>

            <BotaoPadrao onClick={cadastrarCurso}>Cadastrar</BotaoPadrao>
        </div>
             
        <div className={styles.card}>
            <h2>Listar cursos</h2>
            <label className={styles.field}>
                
                <InputPadrao
                    type="text"
                    placeholder="Buscar pelo curso"
                    value={BuscaCurso}
                    onChange={(e) => setBuscarCurso(e.target.value)}

            list="cursos"
                />
            </label>

            <datalist id="cursos">
                <option value="Informática" />
                <option value="Administração" />
                <option value="Contabilidade" />
                <option value="Enfermagem" />
                <option value="Direito" />
                <option value="Engenharia Civil" />
                <option value="Psicologia" />
                <option value="Educação Física" />
                <option value="Turismo" />
                <option value="Marketing" />
            </datalist>


            <div className={styles.cabecario}>
            <p>Curso</p>
            <p>Periodo</p>
            <p>Editar</p>
            </div>
            <hr></hr>

            {cursos.map((curso) => (
                <div key={curso.id} className={styles.cabecarioEmbaixo}>
                    <p>{curso.nome}</p>
                    <p>{curso.periodo}</p>
                    <img src={iconEdit} alt="Editar" className={styles.iconEdit} />
                </div>
            ))}
            
        </div>


        
       </Container>
        
        </>
    );
}