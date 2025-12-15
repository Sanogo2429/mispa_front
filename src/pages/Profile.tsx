import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, Package, LogOut, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import appointmentsData from '@/data/appointments.json';
import ordersData from '@/data/orders.json';

type Tab = 'profile' | 'appointments' | 'orders';

export default function Profile() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userAppointments = appointmentsData.filter((a) => a.userId === user?.id);
  const userOrders = ordersData.filter((o) => o.userId === user?.id);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'profile' as Tab, label: 'Mon Profil', icon: User },
    { id: 'appointments' as Tab, label: 'Mes Rendez-vous', icon: Calendar },
    { id: 'orders' as Tab, label: 'Mes Commandes', icon: Package },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: 'bg-green-100 text-green-700',
      upcoming: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700',
      delivered: 'bg-green-100 text-green-700',
      shipped: 'bg-blue-100 text-blue-700',
      pending: 'bg-yellow-100 text-yellow-700',
    };
    const labels = {
      completed: 'Terminé',
      upcoming: 'À venir',
      cancelled: 'Annulé',
      delivered: 'Livré',
      shipped: 'Expédié',
      pending: 'En attente',
    };
    return (
      <span className={cn('px-2 py-1 rounded-full text-xs font-medium', styles[status as keyof typeof styles])}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <Layout>
      <section className="py-12 bg-background min-h-[calc(100vh-5rem)]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64">
              <div className="bg-card p-6 rounded-lg border border-border sticky top-24">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.firstName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <User className="h-8 w-8 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="font-display text-xl">{user?.firstName} {user?.lastName}</h2>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors',
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-muted'
                      )}
                    >
                      <tab.icon className="h-5 w-5" />
                      {tab.label}
                    </button>
                  ))}
                </nav>

                <hr className="my-6 border-border" />

                <Button
                  variant="outline"
                  className="w-full gap-2 text-destructive hover:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  Déconnexion
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              {activeTab === 'profile' && (
                <div className="bg-card p-8 rounded-lg border border-border animate-fade-in">
                  <h2 className="font-display text-3xl mb-6">Mon Profil</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-muted-foreground">Prénom</label>
                      <p className="font-medium mt-1">{user?.firstName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Nom</label>
                      <p className="font-medium mt-1">{user?.lastName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Email</label>
                      <p className="font-medium mt-1">{user?.email}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Téléphone</label>
                      <p className="font-medium mt-1">{user?.phone || 'Non renseigné'}</p>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <Star className="h-5 w-5 text-primary" />
                      <h3 className="font-display text-xl">Programme Fidélité</h3>
                    </div>
                    <p className="text-muted-foreground">
                      Vous êtes membre Gold avec {userOrders.length + userAppointments.length * 2} points de fidélité.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'appointments' && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-3xl mb-6">Mes Rendez-vous</h2>
                  {userAppointments.length === 0 ? (
                    <div className="bg-card p-8 rounded-lg border border-border text-center">
                      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Aucun rendez-vous pour le moment.</p>
                      <Button className="mt-4" onClick={() => navigate('/rendez-vous')}>
                        Prendre rendez-vous
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="bg-card p-6 rounded-lg border border-border flex flex-col sm:flex-row sm:items-center gap-4"
                        >
                          <div className="flex-1">
                            <h3 className="font-display text-xl mb-2">{appointment.serviceName}</h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <span>{new Date(appointment.date).toLocaleDateString('fr-FR', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                              })}</span>
                              <span>à {appointment.time}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            {getStatusBadge(appointment.status)}
                            <span className="font-display text-xl text-primary">{appointment.price}€</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-3xl mb-6">Mes Commandes</h2>
                  {userOrders.length === 0 ? (
                    <div className="bg-card p-8 rounded-lg border border-border text-center">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Aucune commande pour le moment.</p>
                      <Button className="mt-4" onClick={() => navigate('/boutique')}>
                        Découvrir la boutique
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userOrders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-card p-6 rounded-lg border border-border"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                            <div>
                              <p className="font-medium">Commande {order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.date).toLocaleDateString('fr-FR', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                                })}
                              </p>
                            </div>
                            <div className="flex items-center gap-4 mt-2 sm:mt-0">
                              {getStatusBadge(order.status)}
                              <span className="font-display text-xl text-primary">{order.total.toFixed(2)}€</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-sm">
                                <span>{item.name} x{item.quantity}</span>
                                <span className="text-muted-foreground">{(item.price * item.quantity).toFixed(2)}€</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
