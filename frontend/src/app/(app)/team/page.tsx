"use client"

import PerformanceCard from "@/components/team/PerformanceCard";
import ProfileCard from "@/components/team/ProfileCard";
import { mockProgress, teamMembers, type TeamMember as TeamMemberData } from "@/lib/mock";
import { useState } from "react";



export default function teamPage(){
    const [detail, setDetail] = useState<TeamMemberData[]>(teamMembers);

    const deleteProfile = (id: number) =>
       setDetail((prev) => prev.filter((d) => d.id !== id));

    const editProfile = (id: number) => {
     console.log("edit profile", id); 
     };
    return(
        <div>
            <section>
             <ProfileCard details={detail} onDelete={deleteProfile} onEdit={editProfile} />
           </section>
           <br />
           <section >
            <PerformanceCard members={detail}/>
           </section>
        </div>
      
    );
}