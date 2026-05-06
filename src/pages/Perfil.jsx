import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import './AdminLogin.css';

function Perfil() {
    const [loading, setLoading] = useState(false);
    const [usuario, setUsuario] = useState({
        id: '', nome: '', email: '', foto_url: '', endereco: ''
    });
    const [previewFoto, setPreviewFoto] = useState(null);

    useEffect(() => {
        const dadosLocais = JSON.parse(localStorage.getItem("usuario"));
        if (dadosLocais) {
            setUsuario(dadosLocais);
        }
    }, []);

    const handleFotoChange = async (e) => {
        const arquivo = e.target.files[0];
        if (!arquivo) return;
        setPreviewFoto(URL.createObjectURL(arquivo));

        try {
            setLoading(true);
            const fileExt = arquivo.name.split('.').pop();
            const fileName = `${usuario.id}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(fileName, arquivo, { upsert: true });

            if (uploadError) throw uploadError;

            const { data: publicData } = supabase.storage
                .from('avatars')
                .getPublicUrl(fileName);

            const novaUrl = publicData.publicUrl;
            setUsuario({ ...usuario, foto_url: novaUrl });

        } catch (error) {
            alert("Erro ao enviar foto: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const excluirFoto = async () => {
        if (!window.confirm("Tem certeza que deseja remover sua foto de perfil?")) return;

        try {
            setLoading(true);
            const fileName = usuario.foto_url.split('/').pop().split('?')[0];
            await supabase.storage.from('avatars').remove([fileName]);

            const { error } = await supabase
                .from('usuarios')
                .update({ foto_url: null })
                .eq('id', usuario.id);

            if (error) throw error;

            const usuarioAtualizado = { ...usuario, foto_url: null };
            setUsuario(usuarioAtualizado);
            setPreviewFoto(null);
            localStorage.setItem("usuario", JSON.stringify(usuarioAtualizado));
            window.dispatchEvent(new Event('storage'));
            alert("Foto removida!");
        } catch (error) {
            alert("Erro ao excluir: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const salvarPerfil = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('usuarios')
                .update({
                    nome: usuario.nome,
                    endereco: usuario.endereco,
                    foto_url: usuario.foto_url
                })
                .eq('id', usuario.id);

            if (error) throw error;

            localStorage.setItem("usuario", JSON.stringify(usuario));
            window.dispatchEvent(new Event('storage'));
            alert("Perfil atualizado com sucesso!");

        } catch (error) {
            alert("Erro ao salvar: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main-content" style={{ padding: '20px 5%', minHeight: '80vh' }}>
            <h2 style={{ color: '#2b1a12', textAlign: 'center', margin: '40px 0' }}>MEU PERFIL</h2>

            <div style={{
                maxWidth: '500px', margin: '0 auto', background: 'white',
                padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', textAlign: 'center'
            }}>
                <form onSubmit={salvarPerfil}>
                    {/* FOTO PERFIL */}
                    <div style={{ marginBottom: '30px' }}>
                        <div style={{
                            width: '130px', height: '130px', borderRadius: '50%', margin: '0 auto',
                            overflow: 'hidden', border: '4px solid #F58A07', display: 'flex',
                            alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', position: 'relative'
                        }}>
                            {previewFoto || usuario.foto_url ? (
                                <img src={previewFoto || usuario.foto_url} alt="Foto" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <span style={{ fontSize: '4rem' }}>👤</span>
                            )}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px' }}>
                            <input type="file" accept="image/*" onChange={handleFotoChange} id="input-foto" style={{ display: 'none' }} />
                            <label htmlFor="input-foto" style={{ color: '#F58A07', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                ALTERAR
                            </label>
                            {(previewFoto || usuario.foto_url) && (
                                <span onClick={excluirFoto} style={{ color: '#ff4d4d', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                    EXCLUIR
                                </span>
                            )}
                        </div>
                    </div>

                    {/* CAMPOS DE TEXTO */}
                    <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>NOME COMPLETO:</label>
                            <input type="text" style={inputStyle} value={usuario.nome}
                                onChange={(e) => setUsuario({ ...usuario, nome: e.target.value })} required />
                        </div>

                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>E-MAIL:</label>
                            <input type="email" value={usuario.email} readOnly disabled
                                style={{ ...inputStyle, backgroundColor: '#eee', cursor: 'not-allowed' }} />
                        </div>

                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>ENDEREÇO DE ENTREGA:</label>
                            <input type="text" style={inputStyle} placeholder="Rua, número, bairro..." value={usuario.endereco || ''}
                                onChange={(e) => setUsuario({ ...usuario, endereco: e.target.value })} />
                        </div>

                        {/* CAMPO DE SENHA BLOQUEADO E CENSURADO */}
                        <div>
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>SENHA:</label>
                            <input 
                                type="password" 
                                value="********" 
                                readOnly 
                                disabled 
                                style={{ ...inputStyle, backgroundColor: '#eee', cursor: 'not-allowed' }} 
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} style={{
                        width: '100%', padding: '15px', backgroundColor: '#F58A07', color: 'white',
                        border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '25px'
                    }}>
                        {loading ? 'PROCESSANDO...' : 'SALVAR TODAS AS ALTERAÇÕES'}
                    </button>
                </form>
            </div>
        </div>
    );
}

const inputStyle = {
    width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '5px', boxSizing: 'border-box'
};

export default Perfil;