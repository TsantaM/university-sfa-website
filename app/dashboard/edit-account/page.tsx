import EditAccount from "@/components/elements/edit-account/edit-account";
import EditPassword from "@/components/elements/edit-account/edit-password";
import Section from "@/components/ui/section";
import { getUser } from "@/src/actions/getUserSession";

export default async function EditAccountPage() {

    const user = await getUser()

    return(
        <Section className="flex flex-col gap-3 md:grid md:grid-cols-2">
            <EditAccount name={user?.name ? user?.name : ''} imgUrl={user?.image}/>
            <EditPassword/>
        </Section>
    )
}