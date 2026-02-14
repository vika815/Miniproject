import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios";
import "./Generator.css";
import { Badge, Button, Card, Col, Container, Form, FormControl, FormGroup, FormLabel, FormSelect, Row, Spinner } from 'react-bootstrap';

export default function Generator() {
    const navigate = useNavigate();
    const [keywords, setKeywords] = useState("");
    const [mood, setMood] = useState("funny");
    const [plateform, setPlateform] = useState("instagram");
    const [image, setImage] = useState(null);
    const [caption, setCaption] = useState([]);
    const [hastags, setHastags] = useState([]);
    const [emojis, setEmojis] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("loggedIn");
        navigate("/");
    };

    const handleGenerate = async () => {
        if(keywords.trim() === "") {
            alert("Please enter some keywords");
            return;
        }
    

    try{
        setLoading(true);

        setCaption([]);
        setHastags([]);
        setEmojis([]);

        const formData = new FormData();
        formData.append("keywords", keywords);
        formData.append("mood", mood);
        formData.append("plateform", plateform);
        if(image) {
            formData.append("image", image);
        }

        const res = await axios.post("http://localhost:3001/generate", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        
        });

        setCaption(res.data.captions || []);
        setHastags(res.data.hastags || []);
        setEmojis(res.data.emojis || []);
    } catch (error) {
        console.error("error");
        alert("Server error. Make sure the backend server is running and try again.");
    }
     finally{
        setLoading(false);
     }
    };

    

  return (
      
    <div  className='generator-page'>
      
      <Container className=' py-4'>
           <Row className='justify-content-center'>
              <Col xs={11} sm={11} md={9} lg={7}>
                 <Card className='generator-card'>
                       <div className='d-flex justify-content-between align-items-center mb-3'>
                            <div>
                                <h3 className='generator-title mb-0'> Smart Caption Generator </h3>
                                <p className='generator-subtitle'> Generate captions, hashtags & emojis </p>
                            </div>
                             <Button
                  variant="danger"
                  className="lohout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </Button>

                       </div>
                       
                       <Form>
                           <FormGroup className='mb-3'>
                                <FormLabel className='fw-semibold'>
                                     Upload Image
                                </FormLabel>
                                <FormControl className='generator-input' type='file' accept='image/' onChange={(e) => setImage(e.target.files[0])} />
                                <small className='text-muted'>
                                    (optional - Caption mainly generated using text)
                                </small>
                           </FormGroup>
                           
                           <FormGroup className='mb-3'>
                               <FormLabel className='fw-semibold'>
                                   Topics (OR) Keywords 
                               </FormLabel>
                               <FormControl className='generator-input' type='text' placeholder='Example: travel, beach, friends' value={keywords} onChange={(e) => setKeywords(e.target.value)} required />

                           </FormGroup>

                           <FormGroup className='mb-3'>
                                 <FormLabel className='fw-semibold'> Mood </FormLabel>
                                 <FormSelect className='generator-select' value={mood} onChange={(e) => setMood(e.target.value)} >
                                  
                                   <option value="funny">Funny</option>
                                   <option value="romantic">Romantic</option>
                                   <option value="sad">Sad</option>
                                   <option value="motivational">Motivational</option>
                                   <option value="professional">Professional</option>

                                 </FormSelect>
                           </FormGroup>
                           
                           <FormGroup className='mb-3'>
                               <FormLabel className='fw-semibold'>  Plateform </FormLabel>
                               <FormSelect className='generator-select' value={plateform} onChange={(e) => setPlateform(e.target.value)} >
                                       <option value="instagram">Instagram</option>
                                        <option value="facebook">Facebook</option>
                                        <option value="linkedin">LinkedIn</option>
                                        <option value="twitter">Twitter (X)</option>
                                         
                               </FormSelect>
                           </FormGroup>

                           <Button className='generate-btn' variant='primary' type='button'
                               onClick={handleGenerate}  disabled={loading} >
                                    {
                                        loading ? (
                                            <>
                                              <Spinner size='sm' animation='border' className='me-2' />
                                                Generating...
                                            </>
                                            ) : (
                                                "Generate Caption"
                                            )
                                                 
                                    }
                                </Button>

                       </Form>

                        {(caption.length > 0 || hastags.length > 0 || emojis.length > 0) && (
                             <div className="mt-4">
                                
                  {caption.length > 0 && (
                    <Card className="result-card mb-3">
                      <h5 className="result-heading text-primary">
                        📌 Captions
                      </h5>

                      {caption.map((cap, index) => (
                        <Card
                          key={index}
                          className="p-3 mb-2 border-0 shadow-sm rounded-4"
                          style={{
                            background:
                              "linear-gradient(135deg, #fdfbfb, #ebedee)",
                          }}
                        >
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <strong>Caption {index + 1}:</strong>
                              <p className="caption-item">{cap}</p>
                            </div>

                            <Button
                              size="sm"
                              variant="outline-primary"
                              className="rounded-3"
                              onClick={() => navigator.clipboard.writeText(cap)}
                            >
                              Copy
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </Card>
                  )}

                  
                  {hastags.length > 0 && (
                    <Card className="result-card mb-3">
                      <h5 className="result-heading text-success">
                        #️⃣ Hashtags
                      </h5>

                      <div className="caption-item">
                        {hastags.map((tag, index) => (
                           <Badge
                                                       key={index}
                                                       className="p-2 rounded-3"
                                                       style={{
                                                         background:
                                                           "linear-gradient(90deg, #11998e, #38ef7d)",
                                                         fontSize: "14px",
                                                       }}
                                                     >
                                                       {tag}
                                                     </Badge>

                        ))}
                      </div>

                      <Button
                        size="sm"
                        variant="outline-success"
                        className="mt-3 rounded-3"
                        onClick={() =>
                          navigator.clipboard.writeText(hastags.join(" "))
                        }
                      >
                        Copy Hashtags
                      </Button>
                    </Card>
                  )}

                 
                  {emojis.length > 0 && (
                    <Card className="result-card">
                      <h5 className="result-heading text-warning">
                        😊 Emoji Suggestions
                      </h5>

                      <div className="caption-item" style={{ fontSize: "28px" }}>
                        {emojis.map((emo, index) => (
                          <span key={index} className="me-2">
                            {emo}
                          </span>
                        ))}
                      </div>

                      <Button
                        size="sm"
                        variant="outline-warning"
                        className="mt-3 rounded-3"
                        onClick={() =>
                          navigator.clipboard.writeText(emojis.join(" "))
                        }
                      >
                        Copy Emojis
                      </Button>
                    </Card>
                  )}
                </div>

                        )}        

                 </Card>
              </Col>
           </Row>
      </Container>

    </div>


      
  )
}
