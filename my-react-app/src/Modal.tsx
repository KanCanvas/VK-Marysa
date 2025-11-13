import React, { ReactNode } from 'react';

type Modals = {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    showWelcomeHeader?: boolean;
}

export const Modal: React.FC<Modals> = ({isOpen, onClose, children, showWelcomeHeader = true}) => {
    if(!isOpen) return null;

    return (
        <div 
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                backdropFilter: 'blur(8px)',
                animation: 'fadeIn 0.3s ease'
            }} 
            onClick={onClose}
        >
            <div 
                style={{
                    background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.95) 0%, rgba(26, 47, 61, 0.95) 100%)',
                    padding: '40px',
                    borderRadius: '20px',
                    maxWidth: '450px',
                    width: '90%',
                    position: 'relative',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(100, 181, 246, 0.2)',
                    animation: 'fadeIn 0.4s ease'
                }} 
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        fontSize: '20px',
                        cursor: 'pointer',
                        color: 'rgba(255, 255, 255, 0.8)',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1001
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 107, 107, 0.2)';
                        e.currentTarget.style.color = '#ff6b6b';
                        e.currentTarget.style.transform = 'rotate(90deg)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                        e.currentTarget.style.transform = 'rotate(0deg)';
                    }}
                >
                    ✕
                </button>
                
                {showWelcomeHeader && (
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '30px'
                    }}>
                        <img 
                            src='./src/IMG/маруся black.png' 
                            style={{ 
                                width: '100px', 
                                height: 'auto', 
                                marginBottom: '20px',
                                filter: 'drop-shadow(0 4px 12px rgba(100, 181, 246, 0.3))',
                                transition: 'transform 0.3s ease'
                            }} 
                            alt='Logo' 
                        />
                        <h1 style={{ 
                            margin: '0 0 12px 0', 
                            fontSize: '28px', 
                            background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontWeight: 700
                        }}>
                            Добро пожаловать!
                        </h1>
                        <p style={{ 
                            margin: 0, 
                            color: 'rgba(255, 255, 255, 0.7)', 
                            fontSize: '15px',
                            fontWeight: 400
                        }}>
                            Войдите в свой аккаунт
                        </p>
                    </div>
                )}
                
                <div>
                    {children}
                </div>
            </div>
        </div>
    );
};
