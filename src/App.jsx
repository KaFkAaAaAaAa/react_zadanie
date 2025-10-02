import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'

function App() {
  const duzeLitery = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
  const maleLitery = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
  const cyfry = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const znakiSpecjalne = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '=', '_', '+', '{', '}', '[', ']', '\\', '|', ';', ':', '"', "'", '<', '>', ',', '.', '/', '?', '~', '`'];

  const [mocHasla, setMocHasla] = useState(0)
  const [haslo, setHaslo] = useState('')
  const [Duza, setDuza] = useState(false)
  const [Mala, setMala] = useState(false)
  const [Cyfra, setCyfra] = useState(false)
  const [ZnakSpecjalny, setZnakSpecjalny] = useState(false)
  const [Dlguosc, setDlguosc] = useState(false)

  const handleChange = (e) => {
    const value = e.target.value
    setHaslo(value)

    let moc = 0

    const duza = duzeLitery.some(char => value.includes(char))
    const mala = maleLitery.some(char => value.includes(char))
    const cyfra = cyfry.some(char => value.includes(char))
    const znakSpecjalny = znakiSpecjalne.some(char => value.includes(char))
    const dlugosc = value.length >= 12

    setDuza(duza)
    setMala(mala)
    setCyfra(cyfra)
    setZnakSpecjalny(znakSpecjalny)
    setDlguosc(dlugosc)

    if (duza) moc += 20
    if (mala) moc += 20
    if (cyfra) moc += 20
    if (znakSpecjalny) moc += 20
    if (dlugosc) moc += 20

    setMocHasla(moc)
  }

  return (
      <>
        <h2>Przetestuj swoje hasło</h2>
        <div className="form-group">
          <label htmlFor="exampleInputPassword1"></label>
          <input type="password" className="form-control" id="exampleInputPassword1" onChange={handleChange} value={haslo} />
        </div>
        <div className="progress">
          <div className="progress-bar" role="progressbar" style={{ width: `${mocHasla}%` }} aria-valuenow={mocHasla} aria-valuemin="0" aria-valuemax="100">
            {mocHasla}%
          </div>
        </div>
        <div>
          <p className={Duza ? 'text-success' : 'text-muted'}>
            {Duza ? '✅' : '❌'} Duża litera</p>
          <p className={Mala ? 'text-success' : 'text-muted'}>
            {Mala ? '✅' : '❌'} Mała litera</p>
          <p className={Cyfra ? 'text-success' : 'text-muted'}>
            {Cyfra ? '✅' : '❌'} Cyfra</p>
          <p className={ZnakSpecjalny ? 'text-success' : 'text-muted'}>
            {ZnakSpecjalny ? '✅' : '❌'} Znak specjalny</p>
          <p className={Dlguosc ? 'text-success' : 'text-muted'}>
            {Dlguosc ? '✅' : '❌'} Co najmniej 12 znaków</p>
        </div>
      </>
  )
}

export default App
