import { useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/utils/supabase';

interface AuthState {
  user: User | null;
  session: Session | null;
  isSignedIn: boolean;
  loading: boolean;
  mode: 'local' | 'supabase';
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    isSignedIn: false,
    loading: !!supabase,
    mode: supabase ? 'supabase' : 'local',
  });

  useEffect(() => {
    if (!supabase) {
      setState({
        user: null,
        session: null,
        isSignedIn: false,
        loading: false,
        mode: 'local',
      });
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) {
          return;
        }

        setState({
          user: data.session?.user ?? null,
          session: data.session ?? null,
          isSignedIn: !!data.session?.user,
          loading: false,
          mode: 'supabase',
        });
      })
      .catch(() => {
        if (!mounted) {
          return;
        }

        setState({
          user: null,
          session: null,
          isSignedIn: false,
          loading: false,
          mode: 'supabase',
        });
      });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) {
        return;
      }

      setState({
        user: session?.user ?? null,
        session: session ?? null,
        isSignedIn: !!session?.user,
        loading: false,
        mode: 'supabase',
      });
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return state;
}
