import React, { ReactNode } from 'react';

type Modals = {
    isOpenFilm: boolean;
    onClose: () => void;
    children: ReactNode;
}

export const ModalFilm: React.FC<Modals> = ({isOpenFilm, onClose, children}) => {
    if(!isOpenFilm) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            animation: 'fadeIn 0.3s ease'
        }}>
            <div style={{
                background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 47, 61, 0.98) 100%)',
                padding: '30px',
                borderRadius: '16px',
                maxWidth: '95%',
                maxHeight: '95%',
                position: 'relative',
                boxShadow: '0 25px 70px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(100, 181, 246, 0.2)',
                animation: 'fadeIn 0.4s ease'
            }}>
                <button 
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        fontSize: '22px',
                        cursor: 'pointer',
                        color: 'rgba(255, 255, 255, 0.9)',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                        fontWeight: 'bold'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 107, 107, 0.3)';
                        e.currentTarget.style.color = '#ff6b6b';
                        e.currentTarget.style.transform = 'rotate(90deg) scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                        e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
                    }}
                >
                    ✕
                </button>
                <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
                }}>
                    {children}
                </div>
            </div>
        </div>
    );
};
