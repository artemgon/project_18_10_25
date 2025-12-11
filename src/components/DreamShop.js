import React, { useState } from 'react';

const DreamShop = () => {
    const initialProducts = [
        { id: 1, name: 'Ноутбук', price: 25000, inStock: true },
        { id: 2, name: 'Смартфон', price: 15000, inStock: false },
        { id: 3, name: 'Навушники', price: 2000, inStock: true },
        { id: 4, name: 'Планшет', price: 18000, inStock: true },
        { id: 5, name: 'Смарт-годинник', price: 5000, inStock: false },
        { id: 6, name: 'Клавіатура', price: 1500, inStock: true },
        { id: 7, name: 'Мишка', price: 800, inStock: true },
        { id: 8, name: 'Монітор', price: 12000, inStock: false }
    ];

    const [products] = useState(initialProducts);
    const [showOnlyInStock, setShowOnlyInStock] = useState(false);
    const [sortByPrice, setSortByPrice] = useState(false);

    const availableProducts = products.filter(product => product.inStock);
    const availableCount = availableProducts.length;

    let displayedProducts = [...products];

    if (showOnlyInStock) {
        displayedProducts = displayedProducts.filter(product => product.inStock);
    }

    if (sortByPrice) {
        displayedProducts = [...displayedProducts].sort((a, b) => a.price - b.price);
    }

    const handleResetFilters = () => {
        setShowOnlyInStock(false);
        setSortByPrice(false);
    };

    const totalValue = displayedProducts.reduce((sum, product) => {
        return product.inStock ? sum + product.price : sum;
    }, 0);

    const styles = {
        container: {
            padding: '30px',
            maxWidth: '1000px',
            margin: '0 auto',
            backgroundColor: '#f8f9fa',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        },
        header: {
            textAlign: 'center',
            marginBottom: '30px',
            color: '#2c3e50'
        },
        title: {
            fontSize: '2.5rem',
            margin: '0 0 10px 0',
            color: '#3498db'
        },
        subtitle: {
            fontSize: '1.1rem',
            color: '#7f8c8d',
            margin: '0'
        },
        controls: {
            display: 'flex',
            gap: '15px',
            marginBottom: '25px',
            flexWrap: 'wrap'
        },
        button: {
            padding: '10px 20px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
        },
        activeButton: {
            backgroundColor: '#2ecc71'
        },
        resetButton: {
            backgroundColor: '#e74c3c'
        },
        stats: {
            backgroundColor: 'white',
            padding: '15px 25px',
            borderRadius: '10px',
            marginBottom: '25px',
            border: '2px solid #ecf0f1'
        },
        emptyMessage: {
            textAlign: 'center',
            padding: '40px',
            backgroundColor: 'white',
            borderRadius: '10px',
            border: '2px dashed #bdc3c7',
            margin: '20px 0'
        },
        emptyText: {
            fontSize: '1.5rem',
            color: '#7f8c8d'
        },
        emptyStock: {
            color: '#e74c3c',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            textAlign: 'center',
            marginTop: '20px'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            borderRadius: '10px',
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        },
        tableHeader: {
            backgroundColor: '#2c3e50',
            color: 'white',
            textAlign: 'left',
            padding: '15px'
        },
        tableRow: {
            borderBottom: '1px solid #ecf0f1',
            transition: 'background-color 0.2s'
        },
        tableCell: {
            padding: '15px',
            color: '#2c3e50'
        },
        inStock: {
            color: '#27ae60',
            fontWeight: 'bold'
        },
        outOfStock: {
            color: '#e74c3c',
            fontWeight: 'bold'
        },
        price: {
            color: '#2980b9',
            fontWeight: 'bold'
        },
        summary: {
            marginTop: '25px',
            padding: '15px',
            backgroundColor: '#2ecc71',
            color: 'white',
            borderRadius: '8px',
            textAlign: 'center',
            fontSize: '1.1rem'
        },
        sortIndicator: {
            display: 'inline-block',
            marginLeft: '10px',
            fontSize: '0.9rem',
            color: '#3498db'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>Магазин мрії</h1>
                <p style={styles.subtitle}>Ваші найкращі покупки тут</p>
            </header>

            <div style={styles.controls}>
                <button
                    onClick={() => setShowOnlyInStock(!showOnlyInStock)}
                    style={{
                        ...styles.button,
                        ...(showOnlyInStock && styles.activeButton)
                    }}
                >
                    {showOnlyInStock ? 'Показати всі товари' : 'Показати тільки товари в наявності'}
                </button>

                <button
                    onClick={() => setSortByPrice(!sortByPrice)}
                    style={{
                        ...styles.button,
                        ...(sortByPrice && styles.activeButton)
                    }}
                >
                    {sortByPrice ? 'Сортування за ціною' : 'Сортувати за ціною'}
                    {sortByPrice && <span style={styles.sortIndicator}>↑</span>}
                </button>

                <button
                    onClick={handleResetFilters}
                    style={{ ...styles.button, ...styles.resetButton }}
                >
                    Скинути фільтри
                </button>
            </div>

            <div style={styles.stats}>
                <p><strong>Всього товарів:</strong> {products.length}</p>
                <p><strong>Доступно для покупки:</strong> {availableCount}</p>
                <p><strong>Вартість доступних товарів:</strong> {totalValue.toLocaleString('uk-UA')} грн</p>
            </div>

            {!products || products.length === 0 ? (
                <div style={styles.emptyMessage}>
                    <p style={styles.emptyText}>Наразі немає товарів</p>
                </div>
            ) : (
                <>
                    {availableCount === 0 && (
                        <div style={styles.emptyStock}>
                            Склад порожній
                        </div>
                    )}

                    {displayedProducts.length === 0 ? (
                        <div style={styles.emptyMessage}>
                            <p style={styles.emptyText}>Немає товарів за обраними критеріями</p>
                        </div>
                    ) : (
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.tableHeader}>ID</th>
                                    <th style={styles.tableHeader}>Назва товару</th>
                                    <th style={styles.tableHeader}>Статус</th>
                                    <th style={styles.tableHeader}>Ціна</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayedProducts.map(product => (
                                    <tr key={product.id} style={styles.tableRow}>
                                        <td style={styles.tableCell}>#{product.id}</td>
                                        <td style={styles.tableCell}>{product.name}</td>
                                        <td style={styles.tableCell}>
                                            {product.inStock ? (
                                                <span style={styles.inStock}>В наявності</span>
                                            ) : (
                                                <span style={styles.outOfStock}>Немає</span>
                                            )}
                                        </td>
                                        <td style={styles.tableCell}>
                                            {product.inStock ? (
                                                <span style={styles.price}>{product.price.toLocaleString('uk-UA')} грн</span>
                                            ) : (
                                                <span style={styles.outOfStock}>Немає в наявності</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                    <div style={styles.summary}>
                        <p>Загальна кількість товарів у наявності: <strong>{availableCount}</strong></p>
                        <p>
                            Показано товарів: {displayedProducts.length}
                            {sortByPrice && ' (відсортовано за ціною)'}
                        </p>
                    </div>
                </>
            )}
        </div>
    );
};

export default DreamShop;