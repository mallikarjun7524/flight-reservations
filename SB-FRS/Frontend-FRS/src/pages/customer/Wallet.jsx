import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { walletService } from '../../services/walletService';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { toast } from 'sonner';
import { Wallet as WalletIcon, Plus } from 'lucide-react';
import styles from './Wallet.module.css';

export const Wallet = () => {
  const { user } = useContext(AuthContext);
  const [wallet, setWallet] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [amountToAdd, setAmountToAdd] = useState('');

  useEffect(() => {
    if (!user?.userId) return;
    
    const fetchWallet = async () => {
      try {
        const data = await walletService.getByUser(user.userId);
        setWallet(data);
      } catch (error) {
        // If not found, it might mean user doesn't have a wallet yet.
        console.error('Wallet fetch error', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWallet();
  }, [user]);

  const handleAddMoney = async (e) => {
    e.preventDefault();
    const amount = parseInt(amountToAdd);
    if (!amount || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    try {
      await walletService.addMoney(user.userId, amount);
      const updatedWallet = await walletService.getByUser(user.userId);
      setWallet(updatedWallet);
      toast.success(`Successfully added Rs. ${amount} to wallet`);
      setAmountToAdd('');
    } catch (error) {
      console.error(error);
      toast.error('Failed to add money');
    }
  };

  if (isLoading) return <div className={styles.loader}>Loading wallet...</div>;

  return (
    <div className={styles.container}>
      <Card className={styles.walletCard}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <WalletIcon size={32} />
          </div>
          <h2>My Wallet</h2>
        </div>

        <div className={styles.balanceSection}>
          <p className={styles.balanceLabel}>Current Balance</p>
          <h1 className={styles.balanceAmount}>Rs. {wallet ? wallet.balance : 0}</h1>
        </div>

        <form onSubmit={handleAddMoney} className={styles.addMoneyForm}>
          <h3>Add Money</h3>
          <div className={styles.inputGroup}>
            <input
              className="input-field"
              type="number"
              min="1"
              placeholder="Enter amount"
              value={amountToAdd}
              onChange={(e) => setAmountToAdd(e.target.value)}
            />
            <Button type="submit">
              <Plus size={18} />
              Add
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
