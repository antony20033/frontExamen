import React, { useState, useEffect } from 'react';
import { Card, Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useParticipantes } from '../context/useParticipantes';
import 'bootstrap/dist/css/bootstrap.min.css';

const Gafete = () => {
  const { id } = useParams();
  const { getParticipante } = useParticipantes();
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [badgeData, setBadgeData] = useState(null);

  useEffect(() => {
    const loadParticipante = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getParticipante(id);
        if (result.success) {
          setBadgeData({
            ...result.data,
            social: {
              twitter: result.data.twitter || '',
              instagram: result.data.instagram || '@instagram',
              facebook: result.data.facebook || '@facebook'
            },
            imagen: `https://i.pravatar.cc/400?img=${result.data.avatar || 1}`,
            logo: 'CONGRESO 2025'
          });
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadParticipante();
  }, [id, getParticipante]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !badgeData) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {error || 'No se pudo cargar el gafete'}
        </Alert>
        <Link to="/participantes" className="btn btn-primary">
          Volver a la lista
        </Link>
      </Container>
    );
  }

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100 bg-light py-5">
      <style>{`
        .badge-container {
          perspective: 1000px;
          width: 100%;
          max-width: 560px; /* Más espacio para que no se vea compacto */
        }
        
        .badge-card {
          position: relative;
          width: 100%;
          height: 720px; /* Aumentado para más espacio vertical */
          transition: transform 0.6s;
          transform-style: preserve-3d;
          cursor: pointer;
        }
        
        .badge-card.flipped {
          transform: rotateY(180deg);
        }
        
        .badge-face {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        
        .badge-back {
          transform: rotateY(180deg);
        }
        
        .geometric-pattern {
          background: linear-gradient(135deg, #1a1464 0%, #0d0a3d 100%);
          position: relative;
          overflow: hidden;
        }
        
        .geometric-pattern::before {
          content: '';
          position: absolute;
          width: 200%;
          height: 200%;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(0, 200, 255, 0.2) 0%, transparent 50%);
        }
        
        .profile-image-container {
          position: relative;
          margin-top: -80px; /* elevar más la foto dentro del badge */
          z-index: 10;
        }
        
        .profile-image {
          width: 240px;
          height: 240px;
          border-radius: 50%;
          border: 6px solid #00d4ff;
          object-fit: cover;
          box-shadow: 0 8px 20px rgba(0, 212, 255, 0.4);
        }
        
        .badge-name {
          font-size: 2.2rem;
          font-weight: 900;
          color: #1a1464;
          letter-spacing: 1px;
          margin: 24px 0 8px 0;
        }
        
        .badge-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #00a8cc;
          font-style: italic;
          letter-spacing: 3px;
          margin-bottom: 20px;
        }
        
        .badge-website {
          color: white;
          font-size: 0.95rem;
          padding: 15px;
          background: #1a1464;
        }
        
        .logo-text {
          font-size: 0.9rem;
          color: #555;
          font-weight: 600;
          letter-spacing: 1px;
        }
        
        .qr-placeholder {
          width: 120px;
          height: 120px;
          background: white;
          border: 4px solid #00d4ff;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          position: relative;
        }
        
        .qr-corners {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 3px solid #00d4ff;
        }
        
        .qr-corner-tl { top: 5px; left: 5px; border-right: none; border-bottom: none; }
        .qr-corner-tr { top: 5px; right: 5px; border-left: none; border-bottom: none; }
        .qr-corner-bl { bottom: 5px; left: 5px; border-right: none; border-top: none; }
        
        .social-icon {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          margin-right: 10px;
        }
        
        .info-section {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 8px;
          margin: 10px 0;
        }
        
        .info-label {
          font-size: 0.75rem;
          color: #00a8cc;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 5px;
        }
        
        .info-text {
          font-size: 0.85rem;
          color: #666;
          line-height: 1.4;
        }
      `}</style>

      <div className="badge-container">
        <div className={`badge-card ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
          {/* C  */}
          <Card className="badge-face">
            <div className="geometric-pattern" style={{ height: '250px' }}>
              <div className="d-flex justify-content-center align-items-end h-100">
                <div className="profile-image-container">
                  <img 
                    src={badgeData.imagen} 
                    alt="Profile" 
                    className="profile-image"
                  />
                </div>
              </div>
            </div>
            
            <Card.Body className="text-center bg-white">
              <h2 className="badge-name">{badgeData.nombre}</h2>
              <p className="badge-title">{badgeData.ocupacion}</p>
              
              <div className="mt-4 mb-3">
                <div className="logo-text">{badgeData.logo}</div>
              </div>
            </Card.Body>
            
            <div className="badge-website text-center">
              {badgeData.website}
            </div>
          </Card>

          {/* CARA POSTERIOR */}
          <Card className="badge-face badge-back">
            <Card.Body className="p-4 bg-white">
              <div className="text-end mb-3">
                <div className="logo-text">{badgeData.logo}</div>
              </div>

              <Row className="mb-3">
                <Col xs={5}>
                  <div className="qr-placeholder">
                    <div className="qr-corner-tl qr-corners"></div>
                    <div className="qr-corner-tr qr-corners"></div>
                    <div className="qr-corner-bl qr-corners"></div>
                    <div className="text-center" style={{fontSize: '0.6rem', color: '#999'}}>
                      QR CODE
                    </div>
                  </div>
                </Col>
                <Col xs={7}>
                  <h3 className="badge-name" style={{fontSize: '1.5rem'}}>{badgeData.nombre}</h3>
                  <p className="text-muted mb-2" style={{fontSize: '0.9rem'}}>{badgeData.email}</p>
                  <p className="fw-bold" style={{color: '#1a1464', fontSize: '0.95rem'}}>{badgeData.telefono}</p>
                </Col>
              </Row>

              <div className="info-section">
                <div className="info-label">{badgeData.codigo}</div>
                <div className="info-text">{badgeData.descripcion}</div>
              </div>

              <div className="mt-3">
                <div className="d-flex align-items-center mb-2">
                  <div className="social-icon" style={{background: '#E1306C'}}>
                    <i className="bi bi-instagram"></i>📷
                  </div>
                  <span style={{fontSize: '0.9rem', color: '#666'}}>{badgeData.social.twitter}</span>
                </div>
                <div className="d-flex align-items-center mb-2">
                  <div className="social-icon" style={{background: '#1DA1F2'}}>
                    <i className="bi bi-twitter"></i>🐦
                  </div>
                  <span style={{fontSize: '0.9rem', color: '#666'}}>{badgeData.social.twitter}</span>
                </div>
                <div className="d-flex align-items-center">
                  <div className="social-icon" style={{background: '#4267B2'}}>
                    <i className="bi bi-facebook"></i>📘
                  </div>
                  <span style={{fontSize: '0.9rem', color: '#666'}}>{badgeData.social.twitter}</span>
                </div>
              </div>
            </Card.Body>

            <div className="geometric-pattern" style={{ height: '180px', marginTop: 'auto' }}>
            </div>
          </Card>
        </div>
      </div>
      
      <div className="text-center mt-3 text-muted">
        <small> Haz clic en el gafete para voltearlo</small>
      </div>
    </Container>
  );
};

export default Gafete;