import React, { useState, useEffect } from 'react';
import { X, Send, MapPin, User, CreditCard, ReceiptText, ChevronDown, Clock, AlertCircle } from 'lucide-react';
import { deliveryRates } from '../utils/deliveryData';

const CheckoutModal = ({ isOpen, onClose, cartItems, totalItemsPrice, onClearCart }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        cep: '',
        neighborhood: '',
        street: '',
        number: '',
        complement: '',
        paymentMethod: '',
        changeFor: '',
        cardNumber: '',
        cardName: '',
        cardExpiry: '',
        cardCvv: '',
    });
    const [errors, setErrors] = useState({});
    const [deliveryFee, setDeliveryFee] = useState(0);
    const [showPixScreen, setShowPixScreen] = useState(false);
    const [pixTimer, setPixTimer] = useState(300); // 5 minutes in seconds
    const [paymentType, setPaymentType] = useState(''); // 'delivery' or 'online'
    const [needsChange, setNeedsChange] = useState(null); // null, true, false

    useEffect(() => {
        let interval;
        if (showPixScreen && pixTimer > 0) {
            interval = setInterval(() => {
                setPixTimer(prev => prev - 1);
            }, 1000);
        } else if (pixTimer === 0) {
            setShowPixScreen(false);
            setPixTimer(300);
            alert("O tempo do QR Code PIX expirou. Por favor, tente novamente.");
        }
        return () => clearInterval(interval);
    }, [showPixScreen, pixTimer]);

    useEffect(() => {
        if (formData.neighborhood === 'Retirada no Balcão') {
            setDeliveryFee(0);
        } else if (formData.neighborhood) {
            const rate = deliveryRates.find(r => r.neighborhood === formData.neighborhood);
            if (rate) {
                setDeliveryFee(rate.price);
            } else {
                setDeliveryFee(0);
            }
        } else {
            setDeliveryFee(0);
        }
    }, [formData.neighborhood]);

    if (!isOpen) return null;

    const [isStoreOpenCheck, setIsStoreOpenCheck] = useState(true);

    // VERIFICA STATUS DA LOJA AO ABRIR (PARTE 3 DO PEDIDO)
    useEffect(() => {
        if (isOpen) {
            fetch('https://mr-frango-production-1285.up.railway.app/api/status')
                .then(res => res.json())
                .then(data => setIsStoreOpenCheck(data.isOpen))
                .catch(err => console.error("Erro ao checar status da loja:", err));
        }
    }, [isOpen]);

    const totalOrder = totalItemsPrice + deliveryFee;
    const isPickup = formData.neighborhood === 'Retirada no Balcão';
    const isCreditCard = formData.paymentMethod === 'Cartão de Crédito';

    const handleCepBlur = async (e) => {
        const rawCep = e.target.value.replace(/\D/g, '');

        if (rawCep === '') return;

        if (rawCep.length !== 8) {
            alert('CEP inválido. O CEP deve ter 8 números.');
            return;
        }

        try {
            // Feedback visual de carregamento (opcional, mas bom)
            document.body.style.cursor = 'wait';

            const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
            const data = await response.json();

            document.body.style.cursor = 'default';

            if (data.erro) {
                alert('CEP não encontrado. Por favor, verifique os números.');
                return;
            }

            // Normalização para comparar bairros (remove acentos e lowercase)
            const normalize = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
            const targetBairro = normalize(data.bairro || '');

            // Tenta encontrar o bairro na lista de taxas de entrega
            // Busca exata ou parcial para ser mais flexível
            const matchedNeighborhood = deliveryRates.find(r =>
                normalize(r.neighborhood) === targetBairro
            );

            // Atualiza o formulário
            setFormData(prev => {
                const updated = {
                    ...prev,
                    street: data.logradouro || prev.street,
                    // Se achou o bairro na nossa lista, usa o nome oficial da lista.
                    // Se não achou (ou o ViaCEP não retornou bairro), mantém o que o usuário digitar ou vazio.
                    neighborhood: matchedNeighborhood ? matchedNeighborhood.neighborhood : (data.bairro || prev.neighborhood)
                };
                return updated;
            });

            // Lógica de Alerta de Área (Opcional, mas útil)
            if (!matchedNeighborhood) {
                // Se o bairro retornado não está na nossa lista, não bloqueamos, 
                // mas o usuário terá que selecionar manualmente ou a taxa será 0.
                console.log("Bairro não mapeado automaticamente:", data.bairro);
            }

        } catch (error) {
            document.body.style.cursor = 'default';
            console.error("Erro ao buscar CEP:", error);
            alert("Erro ao buscar informações do CEP. Verifique sua conexão.");
        }
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\D/g, '').slice(0, 16);
        return v.replace(/(\d{4})(?=\d)/g, '$1 ');
    };

    const formatExpiry = (value) => {
        const v = value.replace(/\D/g, '').slice(0, 4);
        if (v.length >= 2) return v.slice(0, 2) + '/' + v.slice(2);
        return v;
    };

    const formatCep = (value) => {
        const v = value.replace(/\D/g, '').slice(0, 8);
        if (v.length > 5) return v.slice(0, 5) + '-' + v.slice(5);
        return v;
    };

    const formatPhone = (value) => {
        const v = value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 10) return `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
        if (v.length > 6) return `(${v.slice(0, 2)}) ${v.slice(2, 6)}-${v.slice(6)}`;
        if (v.length > 2) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
        return v;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === 'cardNumber') formattedValue = formatCardNumber(value);
        if (name === 'cardExpiry') formattedValue = formatExpiry(value);
        if (name === 'cardCvv') formattedValue = value.replace(/\D/g, '').slice(0, 4);
        if (name === 'cep') formattedValue = formatCep(value);
        if (name === 'phone') formattedValue = formatPhone(value);

        setFormData(prev => ({ ...prev, [name]: formattedValue }));

        // Limpa o erro ao digitar
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleFinalize = async (e) => {
        if (e) e.preventDefault();

        const newErrors = {};
        const msg = 'Preencha este campo.';

        if (!formData.name) newErrors.name = msg;
        if (!formData.phone || formData.phone.length < 14) newErrors.phone = 'Telefone inválido';
        if (!formData.neighborhood) newErrors.neighborhood = msg;
        if (!isPickup) {
            if (!formData.cep) newErrors.cep = msg;
            if (!formData.street) newErrors.street = msg;
            if (!formData.number) newErrors.number = msg;
        }
        if (!formData.paymentMethod) newErrors.paymentMethod = msg;

        if (isCreditCard) {
            if (!formData.cardNumber) newErrors.cardNumber = msg;
            if (!formData.cardName) newErrors.cardName = msg;
            if (!formData.cardExpiry) newErrors.cardExpiry = msg;
            if (!formData.cardCvv) newErrors.cardCvv = msg;
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (formData.paymentMethod === 'Pix' && !showPixScreen) {
            setShowPixScreen(true);
            setPixTimer(300);
            return;
        }

        const orderData = {
            id: `ORD-${Math.floor(Math.random() * 100000)}`,
            customerName: formData.name,
            phone: formData.phone,
            address: isPickup
                ? "Retirada no Balcão"
                : `${formData.street}, ${formData.number} - ${formData.neighborhood}${formData.complement ? ` (${formData.complement})` : ''}`,
            neighborhood: formData.neighborhood,
            cep: formData.cep,
            items: cartItems.map(item => {
                // LÓGICA DE PREÇO CORRIGIDA
                // Prioriza o preço do tamanho selecionado (ex: Balde G - 89.99)
                // Se não houver tamanho, usa o preço base do item
                let finalPrice = item.price;
                if (item.selectedSize && typeof item.selectedSize.price === 'number') {
                    finalPrice = item.selectedSize.price;
                }

                // CONSTRUÇÃO FIXA DOS OPCIONAIS
                const options = [];

                // 1. Tamanho
                if (item.selectedSize) {
                    options.push(`Tamanho: ${item.selectedSize.label}`);
                }

                // 2. Molho Grátis (Garante que entra no array)
                if (item.freeSauce) {
                    const sauceName = typeof item.freeSauce === 'string' ? item.freeSauce : item.freeSauce.name;
                    options.push(`Molho Grátis: ${sauceName}`);
                }

                // 3. Molhos Adicionais
                if (item.selectedSauces && Array.isArray(item.selectedSauces)) {
                    item.selectedSauces.forEach(s => options.push(`Adicional: ${s.name}`));
                }

                return {
                    name: item.name,
                    quantity: item.quantity,
                    price: finalPrice, // R$ 89.99 (exemplo)
                    unitPrice: finalPrice,
                    opcionais: options, // Array completo para o Dashboard
                    obs: item.obs || '', // Mantém observação do usuário sem duplicar tamanho
                    selectedSize: item.selectedSize,
                    selectedSauces: item.selectedSauces,
                    freeSauce: item.freeSauce
                };
            }),
            subtotal: totalItemsPrice,
            taxaEntrega: deliveryFee, // Campo OBRIGATÓRIO para o Desktop
            deliveryFee: deliveryFee, // Redundância para garantir
            total: totalOrder,
            paymentMethod: formData.paymentMethod,
            paymentStatus: (formData.paymentMethod === 'Pix' || formData.paymentMethod === 'Cartão de Crédito') ? 'Pago' : 'Pendente',
            changeFor: formData.changeFor,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        try {
            const response = await fetch('https://mr-frango-production-1285.up.railway.app/api/pedidos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                alert("Pedido Recebido com Sucesso! Acompanhe o status.");

                // Clear state in child
                setFormData({
                    name: '',
                    phone: '',
                    cep: '',
                    neighborhood: '',
                    street: '',
                    number: '',
                    complement: '',
                    paymentMethod: '',
                    changeFor: '',
                    cardNumber: '',
                    cardName: '',
                    cardExpiry: '',
                    cardCvv: '',
                });
                setErrors({});
                setPaymentType('');
                setNeedsChange(null);
                setShowPixScreen(false);

                // Clear cart in parent
                if (onClearCart) onClearCart();

                // Close modal
                onClose();

                // Clear current URL state/hash if needed and refresh for safety after 1.5s
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            } else {
                alert("Erro ao enviar o pedido. Por favor, tente novamente.");
            }
        } catch (error) {
            console.error("Erro ao enviar pedido:", error);
            alert("Erro de conexão. Verifique sua internet.");
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.modal}>
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <ReceiptText size={24} color="var(--primary)" />
                        <h2 style={{ marginLeft: '0.8rem' }}>Finalizar Pedido</h2>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}><X size={24} /></button>
                </div>

                <form onSubmit={handleFinalize} style={styles.content} noValidate>
                    {/* AVISO DE LOJA FECHADA */}
                    {!isStoreOpenCheck && (
                        <div className="fade-in" style={{
                            padding: '2rem',
                            textAlign: 'center',
                            background: 'rgba(255, 50, 50, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(255, 50, 50, 0.3)',
                            marginBottom: '1rem'
                        }}>
                            <Clock size={48} color="#ff4444" style={{ marginBottom: '1rem' }} />
                            <h3 style={{ color: '#ff4444', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Loja Fechada</h3>
                            <p style={{ color: '#ccc' }}>Desculpe, não estamos aceitando pedidos no momento.</p>
                            <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '0.5rem' }}>Confira nosso horário de funcionamento.</p>
                        </div>
                    )}

                    {isStoreOpenCheck && showPixScreen ? (
                        <div className="fade-in" style={styles.pixContainer}>
                            <div style={styles.pixHeader}>
                                <div style={styles.timerBadge}>
                                    <Clock size={16} />
                                    <span>Expira em: {formatTime(pixTimer)}</span>
                                </div>
                                <h3 style={styles.pixTitle}>Pagamento via PIX</h3>
                            </div>

                            <div style={styles.qrContainer}>
                                <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=Pagamento Mr Frango Valor R$ ${totalOrder.toFixed(2)}`}
                                    alt="QR Code PIX"
                                    style={styles.qrImage}
                                />
                                <div style={styles.qrOverlay}>✨</div>
                            </div>

                            <div style={styles.pixKeyBox}>
                                <span style={styles.pixKeyLabel}>Chave PIX (CNPJ):</span>
                                <div style={styles.pixKeyRow}>
                                    <code style={styles.pixKey}>12.345.678/0001-90</code>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            navigator.clipboard.writeText("12.345.678/0001-90");
                                            alert("Chave PIX copiada!");
                                        }}
                                        style={styles.copyBtn}
                                    >
                                        Copiar
                                    </button>
                                </div>
                            </div>

                            <div style={styles.pixSteps}>
                                <p>1. Abra o app do seu banco</p>
                                <p>2. Escaneie o QR Code ou cole a chave</p>
                                <p>3. Após pagar, clique no botão abaixo</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleFinalize()}
                                style={styles.confirmPixBtn}
                            >
                                <span>Já paguei, enviar pedido</span>
                                <Send size={20} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowPixScreen(false)}
                                style={styles.backBtn}
                            >
                                Voltar / Alterar Pagamento
                            </button>
                        </div>
                    ) : null}

                    {!showPixScreen && (
                        <>
                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>
                                    <User size={18} style={{ marginRight: '8px' }} />
                                    Informações Pessoais
                                </h3>
                                <div style={styles.inputGroup}>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Seu Nome Completo *"
                                        style={{ ...styles.input, borderColor: errors.name ? '#ff4444' : 'var(--glass-border)' }}
                                        required
                                    />
                                    {errors.name && (
                                        <span style={styles.errorText}>
                                            <AlertCircle size={14} />
                                            {errors.name}
                                        </span>
                                    )}
                                </div>
                                <div style={styles.inputGroup}>
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Seu WhatsApp / Telefone *"
                                        style={{ ...styles.input, borderColor: errors.phone ? '#ff4444' : 'var(--glass-border)' }}
                                        required
                                    />
                                    {errors.phone && (
                                        <span style={styles.errorText}>
                                            <AlertCircle size={14} />
                                            {errors.phone}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>
                                    <MapPin size={18} style={{ marginRight: '8px' }} />
                                    Endereço de Entrega
                                </h3>
                                <div style={styles.grid}>
                                    <div style={styles.inputGroup}>
                                        <input
                                            name="cep"
                                            value={formData.cep}
                                            onChange={handleChange}
                                            onBlur={handleCepBlur}
                                            placeholder="CEP *"
                                            style={{ ...styles.input, borderColor: errors.cep ? '#ff4444' : 'var(--glass-border)' }}
                                            required
                                        />
                                        {errors.cep && (
                                            <span style={styles.errorText}>
                                                <AlertCircle size={14} />
                                                {errors.cep}
                                            </span>
                                        )}
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <div style={styles.selectWrapper}>
                                            <select
                                                name="neighborhood"
                                                value={formData.neighborhood}
                                                onChange={handleChange}
                                                style={{ ...styles.select, borderColor: errors.neighborhood ? '#ff4444' : 'var(--glass-border)' }}
                                                required
                                            >
                                                <option value="" style={{ background: '#121212', color: '#fff' }}>Selecione o Bairro *</option>
                                                {deliveryRates.map((r, i) => (
                                                    <option key={i} value={r.neighborhood} style={{ background: '#121212', color: '#fff' }}>{r.neighborhood}</option>
                                                ))}
                                            </select>
                                            <ChevronDown size={18} style={styles.selectIcon} />
                                        </div>
                                        {errors.neighborhood && (
                                            <span style={styles.errorText}>
                                                <AlertCircle size={14} />
                                                {errors.neighborhood}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {!isPickup && (
                                    <>
                                        <div style={styles.grid}>
                                            <div style={{ ...styles.inputGroup, flex: 3 }}>
                                                <input
                                                    name="street"
                                                    value={formData.street}
                                                    onChange={handleChange}
                                                    placeholder="Rua / Avenida *"
                                                    style={{ ...styles.input, borderColor: errors.street ? '#ff4444' : 'var(--glass-border)' }}
                                                    required
                                                />
                                                {errors.street && (
                                                    <span style={styles.errorText}>
                                                        <AlertCircle size={14} />
                                                        {errors.street}
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ ...styles.inputGroup, flex: 1 }}>
                                                <input
                                                    name="number"
                                                    value={formData.number}
                                                    onChange={handleChange}
                                                    placeholder="Nº *"
                                                    style={{ ...styles.input, borderColor: errors.number ? '#ff4444' : 'var(--glass-border)' }}
                                                    required
                                                />
                                                {errors.number && (
                                                    <span style={styles.errorText}>
                                                        <AlertCircle size={14} />
                                                        {errors.number}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div style={styles.inputGroup}>
                                            <input
                                                name="complement"
                                                value={formData.complement}
                                                onChange={handleChange}
                                                placeholder="Complemento (Apto, Bloco, Casa...)"
                                                style={styles.input}
                                            />
                                        </div>
                                    </>
                                )}

                                {isPickup && (
                                    <div style={styles.pickupInfo}>
                                        <p>Você escolheu retirar seu pedido no balcão. Não é necessário preencher o endereço.</p>
                                        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', opacity: 0.8 }}>Endereço: Rua Edson Tomás Santos 495, São Bernardo</p>
                                    </div>
                                )}
                            </div>

                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>
                                    <CreditCard size={18} style={{ marginRight: '8px' }} />
                                    Pagamento
                                </h3>
                                <div style={styles.paymentTypeGrid}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPaymentType('delivery');
                                            setFormData(prev => ({ ...prev, paymentMethod: '', cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '' }));
                                        }}
                                        style={{
                                            ...styles.paymentTypeCard,
                                            borderColor: paymentType === 'delivery' ? 'var(--primary)' : 'var(--glass-border)',
                                            background: paymentType === 'delivery' ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255,255,255,0.05)'
                                        }}
                                    >
                                        <div style={styles.paymentTypeIcon}>🛵</div>
                                        <span>Pagar na Entrega</span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPaymentType('online');
                                            setFormData(prev => ({ ...prev, paymentMethod: '', changeFor: '' }));
                                        }}
                                        style={{
                                            ...styles.paymentTypeCard,
                                            borderColor: paymentType === 'online' ? 'var(--primary)' : 'var(--glass-border)',
                                            background: paymentType === 'online' ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255,255,255,0.05)'
                                        }}
                                    >
                                        <div style={styles.paymentTypeIcon}>🌐</div>
                                        <span>Pagamento Online</span>
                                    </button>
                                </div>

                                {paymentType === 'delivery' && (
                                    <div className="fade-in" style={styles.subOptions}>
                                        <label style={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="Dinheiro"
                                                checked={formData.paymentMethod === 'Dinheiro'}
                                                onChange={(e) => {
                                                    handleChange(e);
                                                    setNeedsChange(null);
                                                }}
                                                style={styles.radioInput}
                                            />
                                            <span>Dinheiro</span>
                                        </label>

                                        {formData.paymentMethod === 'Dinheiro' && (
                                            <div className="fade-in" style={{ marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Você precisa de troco?</p>
                                                <div style={styles.toggleGroup}>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setNeedsChange(true);
                                                            setFormData(prev => ({ ...prev, changeFor: '' }));
                                                        }}
                                                        style={{
                                                            ...styles.toggleBtn,
                                                            ...(needsChange === true ? styles.toggleBtnActive : {})
                                                        }}
                                                    >
                                                        Sim
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setNeedsChange(false);
                                                            setFormData(prev => ({ ...prev, changeFor: 'Não precisa' }));
                                                        }}
                                                        style={{
                                                            ...styles.toggleBtn,
                                                            ...(needsChange === false ? styles.toggleBtnActive : {})
                                                        }}
                                                    >
                                                        Não
                                                    </button>
                                                </div>

                                                {needsChange === true && (
                                                    <div className="fade-in" style={{ marginTop: '1rem' }}>
                                                        <input
                                                            name="changeFor"
                                                            value={formData.changeFor}
                                                            onChange={handleChange}
                                                            placeholder="Troco para quanto? (Ex: 100)"
                                                            style={styles.input}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        <label style={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="Maquininha (Crédito/Débito)"
                                                checked={formData.paymentMethod === 'Maquininha (Crédito/Débito)'}
                                                onChange={handleChange}
                                                style={styles.radioInput}
                                            />
                                            <span>Maquininha (Crédito/Débito)</span>
                                        </label>
                                    </div>
                                )}

                                {paymentType === 'online' && (
                                    <div className="fade-in" style={styles.subOptions}>
                                        <label style={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="Pix"
                                                checked={formData.paymentMethod === 'Pix'}
                                                onChange={handleChange}
                                                style={styles.radioInput}
                                            />
                                            <span>PIX (Gerar QR Code)</span>
                                        </label>

                                        <label style={styles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="Cartão de Crédito"
                                                checked={formData.paymentMethod === 'Cartão de Crédito'}
                                                onChange={handleChange}
                                                style={styles.radioInput}
                                            />
                                            <span>Cartão de Crédito</span>
                                        </label>

                                        {formData.paymentMethod === 'Cartão de Crédito' && (
                                            <div className="fade-in">
                                                {/* Visual do Cartão */}
                                                <div style={styles.cardVisual}>
                                                    <div style={styles.cardChip}>
                                                        <div style={styles.chipLine}></div>
                                                        <div style={styles.chipLine}></div>
                                                        <div style={styles.chipLine}></div>
                                                        <div style={styles.chipLine}></div>
                                                    </div>
                                                    <div style={styles.cardBrand}>VISA</div>
                                                    <div style={styles.cardDots}>
                                                        •••• •••• •••• {formData.cardNumber ? formData.cardNumber.slice(-4) : '••••'}
                                                    </div>
                                                    <div style={styles.cardDetailsRow}>
                                                        <div>
                                                            <div style={styles.cardLabel}>TITULAR</div>
                                                            <div style={styles.cardValue}>{formData.cardName || 'SEU NOME'}</div>
                                                        </div>
                                                        <div>
                                                            <div style={styles.cardLabel}>VALIDADE</div>
                                                            <div style={styles.cardValue}>{formData.cardExpiry || 'MM/AA'}</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div style={styles.cardForm}>
                                                    <div style={styles.inputGroup}>
                                                        <label style={styles.label}>Número do Cartão</label>
                                                        <input
                                                            name="cardNumber"
                                                            value={formData.cardNumber}
                                                            onChange={handleChange}
                                                            placeholder="0000 0000 0000 0000"
                                                            style={{ ...styles.input, borderColor: errors.cardNumber ? '#ff4444' : 'var(--glass-border)' }}
                                                            required
                                                        />
                                                        {errors.cardNumber && <span style={styles.errorText}><AlertCircle size={14} />{errors.cardNumber}</span>}
                                                    </div>
                                                    <div style={styles.inputGroup}>
                                                        <label style={styles.label}>Nome no Cartão</label>
                                                        <input
                                                            name="cardName"
                                                            value={formData.cardName}
                                                            onChange={handleChange}
                                                            placeholder="COMO ESTÁ NO CARTÃO"
                                                            style={{ ...styles.input, textTransform: 'uppercase', borderColor: errors.cardName ? '#ff4444' : 'var(--glass-border)' }}
                                                            required
                                                        />
                                                        {errors.cardName && <span style={styles.errorText}><AlertCircle size={14} />{errors.cardName}</span>}
                                                    </div>
                                                    <div style={styles.grid}>
                                                        <div style={{ ...styles.inputGroup, flex: 1 }}>
                                                            <label style={styles.label}>Validade</label>
                                                            <input
                                                                name="cardExpiry"
                                                                value={formData.cardExpiry}
                                                                onChange={handleChange}
                                                                placeholder="MM/AA"
                                                                style={{ ...styles.input, borderColor: errors.cardExpiry ? '#ff4444' : 'var(--glass-border)' }}
                                                                required
                                                            />
                                                            {errors.cardExpiry && <span style={styles.errorText}><AlertCircle size={14} />{errors.cardExpiry}</span>}
                                                        </div>
                                                        <div style={{ ...styles.inputGroup, flex: 1 }}>
                                                            <label style={styles.label}>CVV</label>
                                                            <input
                                                                name="cardCvv"
                                                                value={formData.cardCvv}
                                                                onChange={handleChange}
                                                                placeholder="123"
                                                                style={{ ...styles.input, borderColor: errors.cardCvv ? '#ff4444' : 'var(--glass-border)' }}
                                                                type="password"
                                                                required
                                                            />
                                                            {errors.cardCvv && <span style={styles.errorText}><AlertCircle size={14} />{errors.cardCvv}</span>}
                                                        </div>
                                                    </div>
                                                    <p style={styles.cardInfo}>💳 Suas informações são protegidas e não ficam salvas.</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {errors.paymentMethod && (
                                    <span style={{ ...styles.errorText, marginTop: '1rem', display: 'block' }}>
                                        <AlertCircle size={14} /> Seecione uma forma de pagamento acima.
                                    </span>
                                )}
                            </div>

                            <div style={styles.orderSummary}>
                                <div style={styles.summaryRow}>
                                    <span>Subtotal</span>
                                    <span>R$ {totalItemsPrice.toFixed(2).replace('.', ',')}</span>
                                </div>
                                <div style={styles.summaryRow}>
                                    <span>Taxa de Entrega</span>
                                    <span style={{ color: deliveryFee === 0 && formData.neighborhood ? '#4ade80' : '#fff' }}>
                                        {formData.neighborhood ? (deliveryFee === 0 ? 'Grátis' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`) : '--'}
                                    </span>
                                </div>
                                <div style={{ ...styles.summaryRow, color: 'var(--primary)', fontWeight: '800', fontSize: '1.4rem', marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                                    <span>Total</span>
                                    <span>R$ {totalOrder.toFixed(2).replace('.', ',')}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                style={{
                                    ...styles.submitBtn,
                                    opacity: isStoreOpenCheck ? 1 : 0.5,
                                    cursor: isStoreOpenCheck ? 'pointer' : 'not-allowed',
                                    filter: isStoreOpenCheck ? 'none' : 'grayscale(100%)'
                                }}
                                disabled={!isStoreOpenCheck}
                            >
                                <span>{formData.paymentMethod === 'Pix' ? 'Gerar QR Code PIX' : 'Finalizar Pedido'}</span>
                                <Send size={20} />
                            </button>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.85)',
        zIndex: 4000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(10px)',
    },
    modal: {
        background: '#121212',
        width: '95%',
        maxWidth: '500px',
        maxHeight: '90vh',
        borderRadius: '24px',
        overflowY: 'auto',
        border: '1px solid var(--glass-border)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    },
    header: {
        padding: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--glass-border)',
        position: 'sticky',
        top: 0,
        backgroundColor: '#121212',
        zIndex: 10,
    },
    headerTitle: {
        display: 'flex',
        alignItems: 'center',
    },
    closeBtn: {
        background: 'transparent',
        color: '#fff',
    },
    content: {
        padding: '1.5rem',
    },
    section: {
        marginBottom: '2rem',
    },
    sectionTitle: {
        display: 'flex',
        alignItems: 'center',
        fontSize: '1rem',
        color: 'var(--primary)',
        marginBottom: '1rem',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    inputGroup: {
        marginBottom: '1rem',
    },
    input: {
        width: '100%',
        padding: '1rem',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    grid: {
        display: 'flex',
        gap: '1rem',
    },
    selectWrapper: {
        position: 'relative',
        width: '100%',
    },
    select: {
        width: '100%',
        padding: '1rem',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '1rem',
        outline: 'none',
        appearance: 'none',
        cursor: 'pointer',
    },
    selectIcon: {
        position: 'absolute',
        right: '1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-muted)',
        pointerEvents: 'none',
    },
    orderSummary: {
        background: 'rgba(255,255,255,0.03)',
        padding: '1.5rem',
        borderRadius: '16px',
        marginBottom: '2rem',
        border: '1px solid rgba(255,255,255,0.05)',
    },
    summaryRow: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.5rem',
        fontSize: '0.95rem',
        color: 'var(--text-muted)',
    },
    submitBtn: {
        width: '100%',
        padding: '1.2rem',
        background: 'var(--accent)',
        color: '#fff',
        borderRadius: '16px',
        fontWeight: '700',
        fontSize: '1.1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.8rem',
        boxShadow: '0 10px 20px rgba(34, 197, 94, 0.2)',
        border: 'none',
        cursor: 'pointer',
        transition: 'transform 0.2s',
    },
    label: {
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        marginBottom: '0.5rem',
        display: 'block',
        marginLeft: '4px',
    },
    cardForm: {
        marginTop: '1.5rem',
        padding: '1.5rem',
        background: 'rgba(255,255,255,0.02)',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
    },
    cardInfo: {
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        textAlign: 'center',
        marginTop: '1rem',
        opacity: 0.8,
    },
    pickupInfo: {
        background: 'rgba(255, 215, 0, 0.1)',
        border: '1px solid rgba(255, 215, 0, 0.2)',
        padding: '1.2rem',
        borderRadius: '16px',
        marginTop: '1rem',
        color: 'var(--primary)',
        fontSize: '0.95rem',
        lineHeight: '1.4',
    },
    pixContainer: {
        textAlign: 'center',
        padding: '1rem 0',
    },
    pixHeader: {
        marginBottom: '1.5rem',
    },
    pixTitle: {
        fontSize: '1.5rem',
        color: 'var(--primary)',
        marginTop: '0.5rem',
    },
    timerBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 1rem',
        background: 'rgba(255,215,0,0.1)',
        borderRadius: '100px',
        fontSize: '0.9rem',
        color: 'var(--primary)',
        fontWeight: '600',
    },
    qrContainer: {
        position: 'relative',
        width: '200px',
        height: '200px',
        margin: '0 auto 1.5rem',
        background: '#fff',
        padding: '10px',
        borderRadius: '12px',
    },
    qrImage: {
        width: '100%',
        height: '100%',
    },
    qrOverlay: {
        position: 'absolute',
        bottom: '-10px',
        right: '-10px',
        background: 'var(--primary)',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    },
    pixKeyBox: {
        background: 'rgba(255,255,255,0.05)',
        padding: '1rem',
        borderRadius: '12px',
        marginBottom: '1.5rem',
    },
    pixKeyLabel: {
        display: 'block',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        marginBottom: '0.5rem',
    },
    pixKeyRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        justifyContent: 'center',
    },
    pixKey: {
        fontSize: '1rem',
        fontWeight: '700',
        color: '#fff',
        fontFamily: 'monospace',
    },
    copyBtn: {
        background: 'var(--primary)',
        color: '#000',
        padding: '0.4rem 0.8rem',
        borderRadius: '6px',
        fontSize: '0.8rem',
        fontWeight: '700',
        cursor: 'pointer',
        border: 'none',
    },
    pixSteps: {
        textAlign: 'left',
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        marginTop: '1.5rem',
    },
    paymentTypeGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1.5rem',
    },
    paymentTypeCard: {
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        gap: '0.8rem',
        transition: 'all 0.3s ease',
        color: '#fff',
    },
    paymentTypeIcon: {
        fontSize: '1.8rem',
    },
    subOptions: {
        background: 'rgba(255,255,255,0.02)',
        padding: '1rem',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        marginBottom: '1rem',
    },
    radioLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        padding: '0.8rem',
        cursor: 'pointer',
        color: '#fff',
        fontSize: '1rem',
        transition: 'background 0.2s',
        borderRadius: '8px',
    },
    radioInput: {
        accentColor: 'var(--primary)',
        width: '18px',
        height: '18px',
    },
    cardVisual: {
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        borderRadius: '16px',
        padding: '1.5rem',
        color: '#fff',
        marginBottom: '1.5rem',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        position: 'relative',
        marginTop: '1rem',
    },
    cardChip: {
        width: '40px',
        height: '30px',
        background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
        borderRadius: '6px',
        marginBottom: '1rem',
        position: 'relative',
        overflow: 'hidden',
    },
    chipLine: {
        height: '1px',
        background: 'rgba(0,0,0,0.2)',
        margin: '5px 0',
    },
    cardBrand: {
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        fontWeight: '800',
        fontSize: '1.2rem',
        fontStyle: 'italic',
        background: '#fff',
        color: '#0f172a',
        padding: '2px 8px',
        borderRadius: '4px',
    },
    cardDots: {
        fontSize: '1.5rem',
        letterSpacing: '2px',
        marginBottom: '1.5rem',
        fontFamily: 'monospace',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
    },
    cardDetailsRow: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    cardLabel: {
        fontSize: '0.6rem',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: '2px',
        textTransform: 'uppercase',
    },
    cardValue: {
        fontSize: '0.9rem',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    confirmPixBtn: {
        width: '100%',
        padding: '1.2rem',
        background: 'var(--accent)',
        color: '#fff',
        borderRadius: '16px',
        fontWeight: '700',
        fontSize: '1.1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.8rem',
        marginBottom: '1rem',
        border: 'none',
        cursor: 'pointer',
    },
    backBtn: {
        background: 'transparent',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        textDecoration: 'underline',
        border: 'none',
        cursor: 'pointer',
    },
    errorText: {
        color: '#ff4444',
        fontSize: '0.7rem',
        marginTop: '6px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        background: 'rgba(255, 68, 68, 0.1)',
        padding: '4px 8px',
        borderRadius: '6px',
        width: 'fit-content',
        borderLeft: '2px solid #ff4444',
    },
    toggleGroup: {
        display: 'flex',
        gap: '0.8rem',
        marginTop: '0.5rem',
    },
    toggleBtn: {
        flex: 1,
        padding: '0.8rem',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '10px',
        color: '#fff',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    toggleBtnActive: {
        background: 'rgba(255, 215, 0, 0.15)',
        borderColor: 'var(--primary)',
        color: 'var(--primary)',
        boxShadow: '0 0 15px rgba(255, 215, 0, 0.1)',
    },
};

export default CheckoutModal;
