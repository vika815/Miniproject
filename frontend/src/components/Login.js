import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, CardBody, FormGroup } from "react-bootstrap";

export default function Login() {
    const[userrname, setusername] = useState("");
    const[password, setPassword] = useState("");
    const[user, setUser] = useState("");
    const navigate = useNavigate();
    const handleLogin = (e) => {
      e.preventDefault();

      if(user === "" && password === "1234")
      {
        navigate("/Generator");
      }
      else 
      {
        alert("Invalid Username or password");
      }
    };

    const handleGoogleLogin = () => {
       alert("Google Login is not connected yet");
    };

  return (
      <Container fluid className="bg-light vh-100 d-flex align-items-center ">
        <Row className="w-100 justify-content-center" >
           <Col  xs={11} sm={8} md={6} lg={4}>
             <Card className='shadow-ig border-0 rounded-4'>
                  <CardBody className='p-4'>
                    <h3 className='Fw-bold text-center mb-2'>
                      Welcome Back 
                    </h3>
                      <p className='text-center text-muted mb-4'>
                        Login to Smart Caption Generator
                      </p>

                      <Button variant='outline-dark' className='w-100 fw-semibold round-3 mb-3' onClick={handleGoogleLogin} >
                        Continue With Google
                      </Button>
                       
                       <div className='d-flex align-item-center my-3'>
                          <hr className='flex-grow-1' />
                           <span className='px-2 text-muted small'>OR</span>
                           <hr className='flex-grow-1' />
                           

                       </div>

                       <Form onSubmit={handleLogin}>
                           <FormGroup className='mb-3'>
                              <Form.Label className='fw-semibold'>Username</Form.Label>
                                <Form.Control type='text' placeholder='EnterYour Name' value={userrname} onChange={(e) => setusername(e.target.value)} required />

                           </FormGroup>

                           <Form.Group className='mb-3'>
                              <Form.Label className='fw-semibold'>Password</Form.Label>
                                 <Form.Control type='password' placeholder='Enter Your Password' value={password} onChange={(e) => setPassword(e.target.value)} required/>
                           </Form.Group>

                            <Button type='submit' className='w-100 fw-bold rounded-3'>Login</Button>
                       </Form>


                      
                    </CardBody>     
              </Card> 
           
           </Col>

        </Row>

      </Container>
  )
}
