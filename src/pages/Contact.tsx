import { FormEvent, useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'

export default function Contact() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const onSubmit = (e: FormEvent) => {
        e.preventDefault()//чтобы страница не перезагружалась при отправке формы 
        if (!name || !email) return //две палки это ИЛИ . Данное выражение - выйти из фукнции, если какоето поле не заполнено 
        setSubmitted(true)
        }

        return(
            <div className="conntainer py-4"> 
                <h2>Напишите нам</h2>
                {submitted && <Alert variant="success">Спасибо, мы свяжемся с Вами!</Alert>}
                <Form onSubmit={onSubmit}>
                    <Form.Group className="mb-3"> 
                        <Form.Label>Имя</Form.Label> 
                        <Form.Control value={name} onChange={e => setName(e.target.value)} required />
                    </Form.Group> 

                    
                    <Form.Group className="mb-3"> 
                        <Form.Label>Email</Form.Label> 
                        <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                    </Form.Group>

                    
                    <Form.Group className="mb-3"> 
                        <Form.Label>Ваше сообщение</Form.Label> 
                        <Form.Control as="textarea" rows={4} value={message} onChange={e => setMessage(e.target.value)} />
                    </Form.Group>
                    <Button type="submit">Отправить</Button>
                </Form>

            </div> // py это вертикальные отступы, 4 это пиксели
        )
    }