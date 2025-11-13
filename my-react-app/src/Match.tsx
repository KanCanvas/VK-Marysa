import { useState } from "react";

export const Match: React.FC = () => {
    const [count, setCount] = useState(0);
    const [res, setRes] = useState(0);

    const handleSubmit = async (value: number) => {
        try {
            const response = await fetch("http://localhost:5000/math", {
                method: "GET",
                headers: {
                    "X-Count": String(value)
                }
            });

            if(response.ok){
                const data = await response.json();
                setRes(data.received); // Сохраняем только значение, а не весь объект
                console.log("Получено значение:", data.received);
            } else {
                console.error("Ошибка запроса:", response.status);
            }
        } catch (error) {
            console.error("Ошибка:", error);
        }
    };

    return (
        <div style={{ 
            padding: '30px', 
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '20px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
            <h2 style={{
                marginBottom: '20px',
                background: 'linear-gradient(135deg, #64b5f6 0%, #90caf9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: '28px',
                fontWeight: 700
            }}>
                Тест математического сервера
            </h2>
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '30px',
                marginBottom: '24px',
                flexWrap: 'wrap'
            }}>
                <div style={{
                    padding: '16px 24px',
                    background: 'rgba(100, 181, 246, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(100, 181, 246, 0.2)'
                }}>
                    <p style={{ 
                        margin: '0 0 8px 0',
                        fontSize: '14px',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontWeight: 500
                    }}>
                        Отправлено
                    </p>
                    <p style={{ 
                        margin: 0,
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#64b5f6'
                    }}>
                        {count}
                    </p>
                </div>
                <div style={{
                    padding: '16px 24px',
                    background: 'rgba(76, 175, 80, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(76, 175, 80, 0.2)'
                }}>
                    <p style={{ 
                        margin: '0 0 8px 0',
                        fontSize: '14px',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontWeight: 500
                    }}>
                        Результат
                    </p>
                    <p style={{ 
                        margin: 0,
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#4caf50'
                    }}>
                        {res}
                    </p>
                </div>
            </div>
            
            <div style={{ margin: '24px 0', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button 
                    onClick={() => {
                        setCount(5);
                        handleSubmit(5);
                    }}
                    style={{
                        padding: '12px 28px',
                        background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 600,
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(74, 144, 226, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(74, 144, 226, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(74, 144, 226, 0.3)';
                    }}
                >
                    Отправить 5
                </button>
                
                <button 
                    onClick={() => {
                        setCount(10);
                        handleSubmit(10);
                    }}
                    style={{
                        padding: '12px 28px',
                        background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 600,
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(74, 144, 226, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(74, 144, 226, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(74, 144, 226, 0.3)';
                    }}
                >
                    Отправить 10
                </button>
            </div>
            
            <p style={{ 
                fontSize: '14px', 
                color: 'rgba(255, 255, 255, 0.6)',
                marginTop: '20px',
                fontStyle: 'italic'
            }}>
                Сервер накапливает значения: новое = старое + текущее
            </p>
        </div>
    )
}
