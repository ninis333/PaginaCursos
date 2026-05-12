import { useState } from 'react'
import { Container } from "../../components/Container"
import { BotaoPadrao } from "../../components/BotaoPadrao"
import { InputPadrao } from "../../components/InputPadrao"
import styles from './style.module.css'


export function Home(){
    const [nomeCurso, setNomeCurso] = useState('')
    const [periodoCurso, setPeriodoCurso] = useState('')
    const [BuscaCurso, setBuscarCurso] = useState('')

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
                />
            </label>

            <label className={styles.field}>
                
                <InputPadrao
                    type="text"
                    placeholder="Periodo do curso:"
                    value={periodoCurso}
                    onChange={(e) => setPeriodoCurso(e.target.value)}
                />
            </label>

            <BotaoPadrao>Cadastrar</BotaoPadrao>
        </div>
             
        <div className={styles.card}>
            <h2>Listar cursos</h2>
            <label className={styles.field}>
                
                <InputPadrao
                    type="text"
                    placeholder="Buscar pelo curso"
                    value={BuscaCurso}
                    onChange={(e) => setBuscarCurso(e.target.value)}
                />
            </label>

            <div className={styles.cabecario}>
            <p>Curso</p>
            <p>Periodo</p>
            <p>Editar</p>
            </div>
            <hr></hr>
            
        </div>


        
       </Container>
        
        </>
    );
}