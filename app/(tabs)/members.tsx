import { useFamily } from '@/src/hooks/useFamily';
import { useAuth } from '@/src/providers/AuthContext';
import { router } from 'expo-router';
import { MembersPage } from '../../src/components/features/tabs/members';

export default function Index() {
  const { profile, familyId, loading } = useAuth()
  const { members, roleLabel, refetch } = useFamily()
   
  const handleOpenChat = (memberId: string, memberName: string) => {
    router.push({
      pathname: '/modals/chat',
      params: { userId: memberId, name: memberName, type: 'direct' }
    })
  }

  const handleOpenGroupChat = () => {
    router.push({
      pathname: '/modals/chat',
      params: { familyId, name: 'Família', type: 'group' }
    })
  }

  return <MembersPage id={profile?.id!} loading={loading} members={members} onOpenChat={handleOpenChat} onOpenGroupChat={handleOpenGroupChat} label={roleLabel} />;
}
