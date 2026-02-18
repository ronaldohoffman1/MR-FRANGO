import React, { useState, useEffect } from 'react';
import { X, Save, User, Phone, MapPin, CheckCircle, AlertCircle, Building, Hash } from 'lucide-react';

export interface CustomerData {
    id?: string;
    name: string;
    phone: string;
    cep: string;
    neighborhood: string;
    street: string;
    number: string;
    complement: string;
    email?: string;
    notes?: string;
}

interface CustomerRegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: CustomerData;
    onSave: (data: CustomerData) => void;
}

const CustomerRegistrationModal: React.FC<CustomerRegistrationModalProps> = ({ isOpen, onClose, initialData, onSave }) => {
    const [formData, setFormData] = useState<CustomerData>({
        name: '',
        phone: '',
        cep: '',
        neighborhood: '',
        street: '',
        number: '',
        complement: '',
        email: '',
        notes: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                phone: '',
                cep: '',
                neighborhood: '',
                street: '',
                number: '',
                complement: '',
                email: '',
                notes: ''
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-300">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-gray-900/50 sticky top-0 z-10 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                            <User size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-display text-white">
                                {initialData ? 'Editar Cliente' : 'Novo Cliente'}
                            </h2>
                            <p className="text-sm text-gray-400">Preencha os dados completos para cadastro</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">

                    {/* Dados Pessoais */}
                    <div className="space-y-4">
                        <h3 className="text-sm uppercase font-bold text-gray-500 tracking-wider flex items-center gap-2">
                            <User size={14} /> Dados Pessoais
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Nome Completo</label>
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Ex: João Silva"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Telefone / WhatsApp</label>
                                <div className="relative">
                                    <Phone size={16} className="absolute left-3 top-3 text-gray-500" />
                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="(00) 00000-0000"
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Endereço */}
                    <div className="space-y-4 pt-4 border-t border-gray-800">
                        <h3 className="text-sm uppercase font-bold text-gray-500 tracking-wider flex items-center gap-2">
                            <MapPin size={14} /> Endereço de Entrega
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">CEP</label>
                                <input
                                    name="cep"
                                    value={formData.cep}
                                    onChange={handleChange}
                                    placeholder="00000-000"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium text-gray-300">Bairro</label>
                                <input
                                    name="neighborhood"
                                    value={formData.neighborhood}
                                    onChange={handleChange}
                                    placeholder="Bairro"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="space-y-2 md:col-span-3">
                                <label className="text-sm font-medium text-gray-300">Rua / Logradouro</label>
                                <input
                                    name="street"
                                    value={formData.street}
                                    onChange={handleChange}
                                    placeholder="Nome da Rua"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Número</label>
                                <div className="relative">
                                    <Hash size={16} className="absolute left-3 top-3 text-gray-500" />
                                    <input
                                        name="number"
                                        value={formData.number}
                                        onChange={handleChange}
                                        placeholder="123"
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Complemento (Opcional)</label>
                            <input
                                name="complement"
                                value={formData.complement}
                                onChange={handleChange}
                                placeholder="Apto, Bloco, Referência..."
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex gap-4 pt-6 border-t border-gray-800 justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-xl font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/20 flex items-center gap-2"
                        >
                            <Save size={18} />
                            Salvar Cadastro
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default CustomerRegistrationModal;
