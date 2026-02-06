const PrivacyPolicyContent = () => {
  return (
    <div className="prose max-w-none scrollbar-hide">
      <p className="text-gray-700 mb-6">Dernière mise à jour : 30/01/2024</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          1. Collecte des informations
        </h2>
        <p className="text-gray-700 mb-4">
          Nous collectons des informations lorsque vous remplissez le formulaire
          de contact sur notre site. Les informations collectées incluent votre
          nom et votre adresse e-mail.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          2. Utilisation des informations
        </h2>
        <p className="text-gray-700 mb-4">
          Les informations que nous recueillons auprès de vous peuvent être
          utilisées pour :
        </p>
        <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
          <li>Vous répondre à votre demande de contact</li>
          <li>Améliorer notre service client</li>
          <li>Vous envoyer des mises à occasionnelles sur nos services</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          3. Protection des informations
        </h2>
        <p className="text-gray-700 mb-4">
          Nous mettons en œuvre une variété de mesures de sécurité pour
          préserver la sécurité de vos informations personnelles.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          4. Divulgation à des tiers
        </h2>
        <p className="text-gray-700 mb-4">
          Nous ne vendons, n'échangeons et ne transférons pas vos informations
          personnelles identifiables à des tiers.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          5. Consentement
        </h2>
        <p className="text-gray-700">
          En utilisant notre site, vous consentez à notre politique de
          confidentialité.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicyContent;
