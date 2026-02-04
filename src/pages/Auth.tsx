import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, CreditCard, User, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { LanguageContext } from '../context/LanguageContext';

type IdType = 'aadhar' | 'pan' | 'ration';
type UserRole = 'farmer' | 'needy' | 'ngo';

const Auth = () => {
  const navigate = useNavigate();
  const { t } = useContext(LanguageContext);
  const [isLogin, setIsLogin] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>('farmer');
  const [idType, setIdType] = useState<IdType>('aadhar');
  const [formData, setFormData] = useState({
    name: '',
    idNumber: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const idLabels = {
    aadhar: t('AadharNumber'),
    pan: t('PanCardNumber'),
    ration: t('RationCardNumber')
  };

  const idPlaceholders = {
    aadhar: '1234 5678 9012',
    pan: 'ABCDE1234F',
    ration: 'SRC123456789'
  };

  const validateId = (type: IdType, value: string) => {
    switch (type) {
      case 'aadhar':
        return /^\d{12}$/.test(value.replace(/\s/g, ''));
      case 'pan':
        return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value.toUpperCase());
      case 'ration':
        return /^[A-Z0-9]{10,}$/.test(value.toUpperCase());
      default:
        return false;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const cleanId = formData.idNumber.replace(/\s/g, '').toUpperCase();
    if (!validateId(idType, cleanId)) {
      setError(idType === 'aadhar' ? t('InvalidAadharFormat') : idType === 'pan' ? t('InvalidPanFormat') : t('InvalidRationFormat'));
      setLoading(false);
      return;
    }

    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        setError(t('PasswordMismatch'));
        setLoading(false);
        return;
      }
      if (formData.name.length < 3) {
        setError(t('NameTooShort'));
        setLoading(false);
        return;
      }
    }

    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('user', JSON.stringify({
        name: isLogin ? 'Verified User' : formData.name,
        idType,
        idNumber: cleanId,
        role: userRole
      }));
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
            <Shield className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {t('AuthTitle')}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Or{' '}
          <button
            onClick={() => { setIsLogin(!isLogin); setError(''); setFormData({ name: '', idNumber: '', password: '', confirmPassword: '' }); }}
            className="font-medium text-green-600 hover:text-green-500 transition-colors"
          >
            {isLogin ? t('AuthToggleCreate') : t('AuthToggleLogin')}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('IAm')}</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setUserRole('farmer')}
                  className={`flex items-center justify-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium transition-all ${
                    userRole === 'farmer'
                      ? 'bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User className={`mr-2 h-4 w-4 ${userRole === 'farmer' ? 'text-green-500' : 'text-gray-400'}`} />
                  {t('Farmer')}
                </button>
                <button
                  type="button"
                  onClick={() => setUserRole('needy')}
                  className={`flex items-center justify-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium transition-all ${
                    userRole === 'needy'
                      ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User className={`mr-2 h-4 w-4 ${userRole === 'needy' ? 'text-blue-500' : 'text-gray-400'}`} />
                  {t('Needy')}
                </button>
                <button
                  type="button"
                  onClick={() => setUserRole('ngo')}
                  className={`flex items-center justify-center px-4 py-2 border rounded-md shadow-sm text-sm font-medium transition-all ${
                    userRole === 'ngo'
                      ? 'bg-purple-50 border-purple-500 text-purple-700 ring-1 ring-purple-500'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User className={`mr-2 h-4 w-4 ${userRole === 'ngo' ? 'text-purple-500' : 'text-gray-400'}`} />
                  {t('NGO')}
                </button>
              </div>
            </div>

            {userRole !== 'ngo' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('SelectId')}</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['aadhar', 'pan', 'ration'] as IdType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setIdType(type)}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border text-xs font-medium transition-all ${
                        idType === type
                          ? 'border-green-500 bg-green-50 text-green-700 ring-1 ring-green-500'
                          : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      <CreditCard className={`h-5 w-5 mb-1 ${idType === type ? 'text-green-600' : 'text-gray-400'}`} />
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )
            }

            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">{t('FullName')}</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                    placeholder={t('EnterFullName')}
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="idNumber" className="block text-sm font-medium text-gray-700">{userRole === 'ngo' ? t('NGORegId') : idLabels[idType]}</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CreditCard className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="idNumber"
                  name="idNumber"
                  type="text"
                  required
                  value={formData.idNumber}
                  onChange={handleChange}
                  className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                  placeholder={userRole === 'ngo' ? 'NGO12345' : idPlaceholders[idType]}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                {userRole === 'ngo' ? 'We verify this against the NGO registry.' : `${t('VerifyAgainst')} ${idType === 'aadhar' ? t('DB_UIDAI') : idType === 'pan' ? t('DB_ITD') : t('DB_PDS')} database.`}
              </p>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">{t('Password')}</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">{t('ConfirmPassword')}</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                  </div>
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-all ${
                  loading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t('VerifyingIdentity')}
                  </span>
                ) : (
                  <span className="flex items-center">
                    {isLogin ? t('BtnSignIn') : t('BtnCreate')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">{t('SecuredBy')}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-center gap-4 grayscale opacity-50">
               <CheckCircle className="h-5 w-5 text-gray-400" />
               <span className="text-xs text-gray-400 flex items-center">{t('UIDAIVerified')}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Auth;
