

export const UnderDevelop = (
    props: {
        title?: string;
        description?: string;
    }
) => {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '90vh',
            backgroundColor: '#f4f4f4',
            margin: 0,
            padding: 0,
        }}>
            <div style={{
                padding: '2rem',
                borderRadius: '10px',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
            }}>
                <h1 style={{
                    fontSize: '2rem',
                    color: '#333',
                    marginBottom: '1rem',
                }}>🚧 {props.title || 'Page Under Development'} 🚧</h1>
                <p style={{
                    fontSize: '1rem',
                    color: '#666',
                }}>
                    {props.description || 'We\'re currently working hard to bring you this feature. Please check back soon!'}
                </p>
            </div>
        </div>
    );
}