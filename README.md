# CryptoSecure Pro 🔒

Une application web moderne et sécurisée pour le chiffrement et le déchiffrement de messages, construite avec React et CryptoJS.

## 🌟 Caractéristiques

- **Chiffrement multiple** : Support de plusieurs algorithmes de chiffrement
  - AES (recommandé)
  - DES
  - TripleDES
  - RC4
  - Rabbit
  - Fonctions de hachage (SHA256, SHA512, MD5)
- **Mode message temporaire** : Messages auto-destructibles après lecture
- **Interface moderne** : Design élégant et responsive avec Tailwind CSS
- **Sécurité locale** : Tout le traitement est effectué côté client
- **Copie rapide** : Boutons de copie pour les messages chiffrés/déchiffrés
- **Export de données** : Possibilité d'exporter les messages en JSON

## 🚀 Installation

1. Clonez le repository :
```bash
git clone https://github.com/Clementabcd/cryptosecure-pro.git
cd cryptosecure-pro
```

2. Installez les dépendances :
```bash
npm install
```

3. Lancez l'application :
```bash
npm start
```

L'application sera disponible à l'adresse [http://localhost:3000](http://localhost:3000)

## 🔧 Technologies utilisées

- **React** - Framework JavaScript
- **CryptoJS** - Bibliothèque de cryptographie
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes

## 🛡️ Sécurité

- Tout le chiffrement est effectué localement dans le navigateur
- Aucune donnée n'est transmise à des serveurs externes
- Les messages temporaires sont stockés uniquement en mémoire
- Les clés de chiffrement ne sont jamais sauvegardées

## 💻 Utilisation

1. **Chiffrement de message**
   - Entrez votre message
   - Choisissez un algorithme
   - Définissez une clé de chiffrement
   - Cliquez sur "Chiffrer le message"

2. **Déchiffrement de message**
   - Collez le message chiffré
   - Entrez la clé de chiffrement
   - Sélectionnez le même algorithme
   - Cliquez sur "Déchiffrer le message"

3. **Mode temporaire**
   - Activez le mode message temporaire
   - Le message sera supprimé après lecture
   - Idéal pour les informations sensibles

## 📝 License

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amelioration`)
3. Commit vos changements (`git commit -m 'Ajout de fonctionnalité'`)
4. Push sur la branche (`git push origin feature/amelioration`)
5. Ouvrir une Pull Request

## 📞 Support

Pour signaler un bug ou proposer une fonctionnalité, merci d'ouvrir une issue sur GitHub.