import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Copy, Eye, EyeOff, Key, MessageSquare, Clock, Trash2, CheckCircle, AlertCircle, Download, Upload } from 'lucide-react';

// Importation de CryptoJS depuis CDN
const loadCryptoJS = () => {
  return new Promise((resolve, reject) => {
    if (window.CryptoJS) {
      resolve(window.CryptoJS);
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js';
    script.onload = () => resolve(window.CryptoJS);
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

const CryptoApp = () => {
  const [CryptoJS, setCryptoJS] = useState(null);
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [algorithm, setAlgorithm] = useState('AES');
  const [showPassword, setShowPassword] = useState(false);
  const [temporaryMode, setTemporaryMode] = useState(false);
  const [temporaryMessages, setTemporaryMessages] = useState([]);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCryptoJS()
      .then(crypto => {
        setCryptoJS(crypto);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Erreur de chargement CryptoJS:', error);
        setIsLoading(false);
        showNotification('Erreur de chargement de CryptoJS', 'error');
      });
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 4000);
  };

  const encryptMessage = () => {
    if (!CryptoJS) {
      showNotification('CryptoJS non chargé', 'error');
      return;
    }

    if (!message.trim()) {
      showNotification('Veuillez saisir un message', 'error');
      return;
    }
    if (!password.trim()) {
      showNotification('Veuillez saisir un mot de passe', 'error');
      return;
    }

    try {
      let encrypted = '';
      
      switch (algorithm) {
        case 'AES':
          encrypted = CryptoJS.AES.encrypt(message, password).toString();
          break;
        case 'DES':
          encrypted = CryptoJS.DES.encrypt(message, password).toString();
          break;
        case 'TripleDES':
          encrypted = CryptoJS.TripleDES.encrypt(message, password).toString();
          break;
        case 'RC4':
          encrypted = CryptoJS.RC4.encrypt(message, password).toString();
          break;
        case 'Rabbit':
          encrypted = CryptoJS.Rabbit.encrypt(message, password).toString();
          break;
        case 'SHA256':
          encrypted = CryptoJS.SHA256(message + password).toString();
          break;
        case 'SHA512':
          encrypted = CryptoJS.SHA512(message + password).toString();
          break;
        case 'MD5':
          encrypted = CryptoJS.MD5(message + password).toString();
          break;
        default:
          encrypted = CryptoJS.AES.encrypt(message, password).toString();
      }

      setEncryptedMessage(encrypted);
      
      if (temporaryMode) {
        const tempMessage = {
          id: Date.now(),
          encrypted,
          algorithm,
          password,
          createdAt: new Date().toLocaleString('fr-FR'),
          readCount: 0
        };
        setTemporaryMessages(prev => [...prev, tempMessage]);
      }

      showNotification('✅ Message chiffré avec succès !');
    } catch (error) {
      console.error('Erreur de chiffrement:', error);
      showNotification('❌ Erreur lors du chiffrement', 'error');
    }
  };

  const decryptMessage = () => {
    if (!CryptoJS) {
      showNotification('CryptoJS non chargé', 'error');
      return;
    }

    if (!encryptedMessage.trim()) {
      showNotification('Veuillez saisir un message chiffré', 'error');
      return;
    }
    if (!password.trim()) {
      showNotification('Veuillez saisir le mot de passe', 'error');
      return;
    }

    try {
      let decrypted = '';
      
      switch (algorithm) {
        case 'AES':
          const bytesAES = CryptoJS.AES.decrypt(encryptedMessage, password);
          decrypted = bytesAES.toString(CryptoJS.enc.Utf8);
          break;
        case 'DES':
          const bytesDES = CryptoJS.DES.decrypt(encryptedMessage, password);
          decrypted = bytesDES.toString(CryptoJS.enc.Utf8);
          break;
        case 'TripleDES':
          const bytes3DES = CryptoJS.TripleDES.decrypt(encryptedMessage, password);
          decrypted = bytes3DES.toString(CryptoJS.enc.Utf8);
          break;
        case 'RC4':
          const bytesRC4 = CryptoJS.RC4.decrypt(encryptedMessage, password);
          decrypted = bytesRC4.toString(CryptoJS.enc.Utf8);
          break;
        case 'Rabbit':
          const bytesRabbit = CryptoJS.Rabbit.decrypt(encryptedMessage, password);
          decrypted = bytesRabbit.toString(CryptoJS.enc.Utf8);
          break;
        case 'SHA256':
        case 'SHA512':
        case 'MD5':
          showNotification('⚠️ Les fonctions de hachage ne peuvent pas être déchiffrées', 'error');
          return;
        default:
          const bytesDefault = CryptoJS.AES.decrypt(encryptedMessage, password);
          decrypted = bytesDefault.toString(CryptoJS.enc.Utf8);
      }

      if (!decrypted) {
        throw new Error('Déchiffrement impossible - Clé incorrecte');
      }

      setDecryptedMessage(decrypted);
      showNotification('✅ Message déchiffré avec succès !');
    } catch (error) {
      console.error('Erreur de déchiffrement:', error);
      showNotification('❌ Erreur lors du déchiffrement - Vérifiez la clé', 'error');
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showNotification('📋 Copié dans le presse-papiers !');
    } catch (error) {
      showNotification('Erreur de copie', 'error');
    }
  };

  const readTemporaryMessage = (id) => {
    const message = temporaryMessages.find(msg => msg.id === id);
    if (message) {
      setEncryptedMessage(message.encrypted);
      setPassword(message.password);
      setAlgorithm(message.algorithm);
      setTemporaryMessages(prev => prev.filter(msg => msg.id !== id));
      showNotification('📖 Message temporaire chargé et supprimé', 'info');
    }
  };

  const exportData = () => {
    const data = {
      message,
      encryptedMessage,
      algorithm,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crypto-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('📄 Données exportées !');
  };

  const clearAll = () => {
    setMessage('');
    setPassword('');
    setEncryptedMessage('');
    setDecryptedMessage('');
    showNotification('🗑️ Tout effacé !', 'info');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Chargement de CryptoJS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg transform transition-all duration-300 ${
          notification.type === 'success' ? 'bg-green-500 text-white' : 
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
        }`}>
          {notification.type === 'success' ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-indigo-600 rounded-xl">
              <Lock className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">CryptoSecure Pro</h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Application professionnelle de cryptage sécurisé avec CryptoJS. 
            Chiffrez vos messages avec les meilleurs algorithmes de sécurité.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Panneau de configuration */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Key className="text-indigo-600" size={24} />
                Configuration
              </h2>

              {/* Algorithme */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Algorithme de chiffrement
                </label>
                <select 
                  value={algorithm} 
                  onChange={(e) => setAlgorithm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                >
                  <optgroup label="Chiffrement symétrique">
                    <option value="AES">AES (Recommandé)</option>
                    <option value="DES">DES</option>
                    <option value="TripleDES">TripleDES</option>
                    <option value="RC4">RC4</option>
                    <option value="Rabbit">Rabbit</option>
                  </optgroup>
                  <optgroup label="Fonctions de hachage">
                    <option value="SHA256">SHA256</option>
                    <option value="SHA512">SHA512</option>
                    <option value="MD5">MD5</option>
                  </optgroup>
                </select>
              </div>

              {/* Mode temporaire */}
              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Clock className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                  <div className="flex-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={temporaryMode}
                        onChange={(e) => setTemporaryMode(e.target.checked)}
                        className="w-4 h-4 text-amber-600 bg-gray-100 border-gray-300 rounded focus:ring-amber-500"
                      />
                      <span className="text-gray-800 font-medium">Mode message temporaire</span>
                    </label>
                    <p className="text-gray-600 text-sm mt-1">
                      Les messages sont automatiquement supprimés après lecture
                    </p>
                  </div>
                </div>
              </div>

              {/* Mot de passe */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Clé de chiffrement
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Entrez votre clé secrète..."
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    type="button"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={exportData}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium"
                >
                  <Download size={18} />
                  Exporter
                </button>
                <button
                  onClick={clearAll}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors font-medium"
                >
                  <Trash2 size={18} />
                  Tout effacer
                </button>
              </div>
            </div>
          </div>

          {/* Panneau principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Message à chiffrer */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <MessageSquare className="text-green-600" size={22} />
                Message à chiffrer
              </h3>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Entrez votre message confidentiel ici..."
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
              <button
                onClick={encryptMessage}
                disabled={!CryptoJS}
                className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg transition-all shadow-lg transform hover:scale-[1.02]"
              >
                <Lock size={18} />
                Chiffrer le message
              </button>
            </div>

            {/* Message chiffré */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Lock className="text-yellow-600" size={22} />
                Message chiffré
              </h3>
              <div className="relative">
                <textarea
                  value={encryptedMessage}
                  onChange={(e) => setEncryptedMessage(e.target.value)}
                  placeholder="Le message chiffré apparaîtra ici ou collez un message à déchiffrer..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors font-mono text-sm"
                />
                {encryptedMessage && (
                  <button
                    onClick={() => copyToClipboard(encryptedMessage)}
                    className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-gray-300 transition-colors"
                    title="Copier le message chiffré"
                  >
                    <Copy size={16} />
                  </button>
                )}
              </div>
              <button
                onClick={decryptMessage}
                disabled={!CryptoJS}
                className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg transition-all shadow-lg transform hover:scale-[1.02]"
              >
                <Unlock size={18} />
                Déchiffrer le message
              </button>
            </div>

            {/* Message déchiffré */}
            {decryptedMessage && (
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <CheckCircle className="text-green-600" size={22} />
                  Message déchiffré
                </h3>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-gray-800 whitespace-pre-wrap">{decryptedMessage}</p>
                </div>
                <button
                  onClick={() => copyToClipboard(decryptedMessage)}
                  className="mt-4 flex items-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors font-medium"
                >
                  <Copy size={16} />
                  Copier le message déchiffré
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Messages temporaires */}
        {temporaryMessages.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Clock className="text-amber-600" size={22} />
              Messages temporaires ({temporaryMessages.length})
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {temporaryMessages.map((msg) => (
                <div key={msg.id} className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-800 font-mono text-sm truncate bg-white px-2 py-1 rounded border">
                        {msg.encrypted.substring(0, 40)}...
                      </p>
                      <div className="mt-2 text-xs text-gray-600">
                        <p><span className="font-medium">Algorithme:</span> {msg.algorithm}</p>
                        <p><span className="font-medium">Créé le:</span> {msg.createdAt}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => readTemporaryMessage(msg.id)}
                      className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                    >
                      📖 Lire & Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg border border-gray-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-gray-600 text-sm font-medium">
              🔒 Chiffrement local sécurisé • Aucune donnée transmise sur le réseau
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CryptoApp;