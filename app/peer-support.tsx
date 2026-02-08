import { Redirect } from 'expo-router';

// In a real app, check 'hasAgreed' state here.
// For demo, we always route to Pledge first.
export default function Matcher() {
    return <Redirect href="/pledge" />;
}
