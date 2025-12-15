import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Package,
  Calendar,
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  LayoutDashboard,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import usersData from '@/data/users.json';
import productsData from '@/data/products.json';
import servicesData from '@/data/services.json';
import appointmentsData from '@/data/appointments.json';
import ordersData from '@/data/orders.json';

type Tab = 'dashboard' | 'users' | 'products' | 'services' | 'appointments' | 'orders';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { user, logout } = useAuth();

  const stats = [
    {
      label: 'Utilisateurs',
      value: usersData.length,
      change: '+12%',
      trend: 'up',
      icon: Users,
    },
    {
      label: 'Produits',
      value: productsData.length,
      change: '+5%',
      trend: 'up',
      icon: Package,
    },
    {
      label: 'Rendez-vous',
      value: appointmentsData.length,
      change: '+28%',
      trend: 'up',
      icon: Calendar,
    },
    {
      label: 'Commandes',
      value: ordersData.length,
      change: '-3%',
      trend: 'down',
      icon: ShoppingBag,
    },
  ];

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'users' as Tab, label: 'Utilisateurs', icon: Users },
    { id: 'products' as Tab, label: 'Produits', icon: Package },
    { id: 'services' as Tab, label: 'Services', icon: Sparkles },
    { id: 'appointments' as Tab, label: 'Rendez-vous', icon: Calendar },
    { id: 'orders' as Tab, label: 'Commandes', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border shrink-0">
        <div className="p-6">
          <Link to="/" className="block">
            <h1 className="font-display text-2xl text-sidebar-primary">MISPA</h1>
            <p className="text-xs text-sidebar-foreground/60">Administration</p>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors',
                activeTab === tab.id
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'hover:bg-sidebar-accent/50 text-sidebar-foreground/80'
              )}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border w-64">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
              <span className="font-display text-sidebar-primary">
                {user?.firstName?.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium">{user?.firstName}</p>
              <p className="text-xs text-sidebar-foreground/60">Administrateur</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full gap-2 border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Tableau de bord</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card p-6 rounded-lg border border-border"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div
                      className={cn(
                        'flex items-center gap-1 text-sm font-medium',
                        stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      )}
                    >
                      {stat.change}
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                  <p className="text-3xl font-display mb-1">{stat.value}</p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h2 className="font-display text-2xl mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Rendez-vous récents
                </h2>
                <div className="space-y-4">
                  {appointmentsData.slice(0, 3).map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium">{apt.serviceName}</p>
                        <p className="text-sm text-muted-foreground">{apt.date} à {apt.time}</p>
                      </div>
                      <span className={cn(
                        'px-2 py-1 rounded-full text-xs font-medium',
                        apt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      )}>
                        {apt.status === 'completed' ? 'Terminé' : 'À venir'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h2 className="font-display text-2xl mb-4 flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Commandes récentes
                </h2>
                <div className="space-y-4">
                  {ordersData.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.items.length} article(s)</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-primary">{order.total.toFixed(2)}€</p>
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        )}>
                          {order.status === 'delivered' ? 'Livré' : 'Expédié'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Utilisateurs</h1>
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium">Utilisateur</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Rôle</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Téléphone</th>
                  </tr>
                </thead>
                <tbody>
                  {usersData.map((u) => (
                    <tr key={u.id} className="border-t border-border">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={u.avatar} alt={u.firstName} className="w-10 h-10 rounded-full object-cover" />
                          <span className="font-medium">{u.firstName} {u.lastName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                        )}>
                          {u.role === 'admin' ? 'Admin' : 'Client'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{u.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Produits</h1>
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium">Produit</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Catégorie</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Prix</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {productsData.map((product) => (
                    <tr key={product.id} className="border-t border-border">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{product.category}</td>
                      <td className="px-6 py-4 font-display text-primary">{product.price}€</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          product.stock > 20 ? 'bg-green-100 text-green-700' : 
                          product.stock > 5 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                        )}>
                          {product.stock} en stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Services</h1>
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium">Service</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Catégorie</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Durée</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Prix</th>
                  </tr>
                </thead>
                <tbody>
                  {servicesData.map((service) => (
                    <tr key={service.id} className="border-t border-border">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={service.image} alt={service.name} className="w-12 h-12 rounded-lg object-cover" />
                          <span className="font-medium">{service.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{service.category}</td>
                      <td className="px-6 py-4 text-muted-foreground">{service.duration} min</td>
                      <td className="px-6 py-4 font-display text-primary">{service.price}€</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Rendez-vous</h1>
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium">Service</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Heure</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Statut</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Prix</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsData.map((apt) => (
                    <tr key={apt.id} className="border-t border-border">
                      <td className="px-6 py-4 font-medium">{apt.serviceName}</td>
                      <td className="px-6 py-4 text-muted-foreground">{apt.date}</td>
                      <td className="px-6 py-4 text-muted-foreground">{apt.time}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          apt.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        )}>
                          {apt.status === 'completed' ? 'Terminé' : 'À venir'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-display text-primary">{apt.price}€</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="animate-fade-in">
            <h1 className="font-display text-4xl mb-8">Commandes</h1>
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium">Commande</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Articles</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Statut</th>
                    <th className="px-6 py-4 text-left text-sm font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {ordersData.map((order) => (
                    <tr key={order.id} className="border-t border-border">
                      <td className="px-6 py-4 font-medium">{order.id}</td>
                      <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                      <td className="px-6 py-4 text-muted-foreground">{order.items.length} article(s)</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        )}>
                          {order.status === 'delivered' ? 'Livré' : 'Expédié'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-display text-primary">{order.total.toFixed(2)}€</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
