import React, { ReactNode } from 'react';

type Modals = {
    isOpenFilm: boolean;
    onClose: () => void;
    children: ReactNode;
}

export const ModalFilmFiltr: React.FC<Modals> = ({isOpenFilm, onClose, children}) => {
    if(!isOpenFilm) return null;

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
                    padding: '30px',
                    borderRadius: '20px',
                    maxWidth: '700px',
                    width: '90%',
                    maxHeight: '85%',
                    position: 'relative',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(100, 181, 246, 0.2)',
                    animation: 'fadeIn 0.4s ease'
                }} 
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingBottom: '16px'
                }}>
                    <h2 style={{ 
                        margin: 0, 
                        fontSize: '24px',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Результаты поиска
                    </h2>
                    <button 
                        onClick={onClose}
                        style={{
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
                            justifyContent: 'center'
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
                </div>
                <div style={{ 
                    maxHeight: '500px', 
                    overflowY: 'auto',
                    paddingRight: '8px'
                }}>
                    {children}
                </div>
            </div>
        </div>
    );
};
