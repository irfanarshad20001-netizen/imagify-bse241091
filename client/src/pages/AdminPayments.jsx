import { useContext, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'

const AdminPayments = () => {
    const { backendUrl, user, token } = useContext(AppContext)
    const [adminSecret, setAdminSecret] = useState('')
    const [payments, setPayments] = useState([])
    const [loading, setLoading] = useState(false)

    const loadPayments = async () => {
        if (!adminSecret && user?.role !== 'admin') {
            toast.error('Enter the admin secret')
            return
        }

        setLoading(true)

        try {
            const { data } = await axios.get(
                `${backendUrl}/api/payment/pending`,
                {
                    headers: user?.role === 'admin'
                        ? { token }
                        : { 'x-admin-secret': adminSecret }
                }
            )
            setPayments(data.payments)
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to load payment proofs'
            )
        } finally {
            setLoading(false)
        }
    }

    const updatePayment = async (paymentId, action) => {
        try {
            const { data } = await axios.post(
                `${backendUrl}/api/payment/${action}/${paymentId}`,
                {},
                {
                    headers: user?.role === 'admin'
                        ? { token }
                        : { 'x-admin-secret': adminSecret }
                }
            )
            toast.success(data.message)
            await loadPayments()
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Unable to update payment'
            )
        }
    }

    return (
        <div className='min-h-[80vh] py-12'>
            <h1 className='text-3xl font-medium text-center'>Payment proofs</h1>
            {user?.role !== 'admin' && (
            <div className='max-w-xl mx-auto flex gap-2 mt-8'>
                <input
                    type='password'
                    value={adminSecret}
                    onChange={(event) => setAdminSecret(event.target.value)}
                    placeholder='Admin secret'
                    className='flex-1 border border-gray-300 rounded px-4 py-2'
                />
                <button
                    onClick={loadPayments}
                    disabled={loading}
                    className='bg-gray-800 text-white px-6 rounded cursor-pointer'
                >
                    {loading ? 'Loading...' : 'Load'}
                </button>
            </div>
            )}
            {user?.role === 'admin' && (
                <div className='text-center mt-8'>
                    <p className='text-green-700'>Admin access: {user.name}</p>
                    <button
                        onClick={loadPayments}
                        disabled={loading}
                        className='bg-gray-800 text-white px-6 py-2 rounded mt-4 cursor-pointer'
                    >
                        {loading ? 'Loading...' : 'Load pending payments'}
                    </button>
                </div>
            )}

            <div className='max-w-5xl mx-auto mt-10 grid gap-6'>
                {payments.map((payment) => (
                    <div
                        key={payment._id}
                        className='bg-white border border-neutral-200 rounded p-5'
                    >
                        <div className='flex flex-wrap gap-4 justify-between'>
                            <div>
                                <p><strong>User:</strong> {payment.user?.name} ({payment.user?.email})</p>
                                <p><strong>Amount:</strong> Rs {payment.amount.toLocaleString('en-PK')}</p>
                                <p><strong>Credits:</strong> {payment.credits}</p>
                                <p><strong>Reference:</strong> {payment.reference || 'Not provided'}</p>
                            </div>
                            <div className='flex gap-2'>
                                <button
                                    onClick={() => updatePayment(payment._id, 'approve')}
                                    className='bg-green-700 text-white px-5 py-2 rounded cursor-pointer'
                                >
                                    Approve
                                </button>
                                <button
                                    onClick={() => updatePayment(payment._id, 'reject')}
                                    className='bg-red-700 text-white px-5 py-2 rounded cursor-pointer'
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                        <img
                            src={payment.proofImage}
                            alt='Payment proof'
                            className='max-h-96 mt-5 rounded border'
                        />
                    </div>
                ))}
                {!loading && payments.length === 0 && (
                    <p className='text-center text-gray-500'>No pending payments.</p>
                )}
            </div>
        </div>
    )
}

export default AdminPayments
