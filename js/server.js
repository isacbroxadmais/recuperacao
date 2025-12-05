
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const app = express();
const port = 3000;


app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true }));


app.use((req, res, next) => {
  
    res.header('Access-Control-Allow-Origin', '*'); 
    res.header('Access-Control-Allow-Methods', 'GET, POST');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});


app.post('/inscreva-se', (req, res) => {
    const { nome, idade, email, telefone } = req.body;

    console.log('Dados recebidos do formulário:', req.body);


    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'SEU_EMAIL_AQUI', 
            pass: 'SUA_SENHA_DE_APP_AQUI' 
        }
    });

    
    let mailOptions = {
        from: 'SEU_EMAIL_AQUI',
        to: 'EMAIL_DE_DESTINO_AQUI', 
        subject: 'Nova Inscrição no Creative IA',
        html: `
            <h2>Nova Inscrição Recebida!</h2>
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>Idade:</strong> ${idade}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Telefone:</strong> ${telefone}</p>
        `
    };


    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Erro ao enviar e-mail:', error);
           
            return res.status(500).json({ 
                success: false, 
                message: 'Erro ao processar a inscrição. Tente novamente mais tarde.' 
            });
        }
        
        console.log('E-mail enviado: ' + info.response);
       
        res.json({ 
            success: true, 
            message: 'Inscrição realizada com sucesso! Você receberá um e-mail de confirmação.' 
        });
    });
});

app.get('/', (req, res) => {
    res.send('Servidor Creative IA rodando na porta ' + port);
});


app.listen(port, () => {
    console.log(`Servidor backend rodando em http://localhost:${port}`);
});