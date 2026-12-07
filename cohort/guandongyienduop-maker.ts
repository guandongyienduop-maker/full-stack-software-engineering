
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Duop Yien",
    location: "Kakuma, Kenya",
    goals: [
        "Become a professional full-stack software engineer",
        "Build useful technology solutions",
        "Improve my programming skills"
    ],
    githubUrl: "https://github.com/guandongyienduop-maker"
};

function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
