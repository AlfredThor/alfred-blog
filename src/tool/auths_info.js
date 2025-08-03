import {useStore} from "vuex";
import {ref} from "vue";
import {useRouter} from "vue-router";

export function Auth_info() {
    const store = useStore();
    const router = useRouter();

    const token = store.state.token;
    const uuid = ref(router.currentRoute.value.params.uuid)
    const informationid = ref(router.currentRoute.value.params.informationid)
    const task_id = ref(router.currentRoute.value.params.task_id)
    const user_info = store.state.userInfo

    return {
        token, uuid, user_info, router, store, informationid, task_id
    }

}