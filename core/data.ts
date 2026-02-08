export const DOCTORS = [
    {
        id: 'd1',
        name: 'Dr. Anjali Sharma',
        role: 'Clinical Psychologist',
        collegeId: 'SSGB',
        location: 'Block A, Room 104',
        languages: ['English', 'Hindi', 'Dogri'],
        isAvailable: true,
        photo: 'https://randomuser.me/api/portraits/women/44.jpg', // Placeholder
    },
    {
        id: 'd2',
        name: 'Dr. Rahul Verma',
        role: 'Student Welfare Officer',
        collegeId: 'SSGB',
        location: 'Block B, Room 20',
        languages: ['English', 'Hindi'],
        isAvailable: false,
        photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
        id: 'd3',
        name: 'Dr. Priyanshi Gupta',
        role: 'Counselor',
        collegeId: 'OTHER',
        location: 'Main Campus',
        languages: ['English'],
        isAvailable: true,
        photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    }
];

export const RESOURCES = [
    {
        id: 'r1',
        title: 'Rain on Tin Roof',
        type: 'AUDIO',
        category: 'SLEEP',
        language: 'English',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Free dummy
    },
    {
        id: 'r2',
        title: 'Grounding Technique',
        type: 'AUDIO',
        category: 'ANXIETY',
        language: 'Dogri',
    },
    {
        id: 'r3',
        title: 'Exam Schedule 2026',
        type: 'PDF',
        category: 'CAMPUS',
        collegeId: 'SSGB',
    }
];
