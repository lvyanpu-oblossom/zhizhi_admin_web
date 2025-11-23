<template>
  <div class="w-full h-[calc(100vh-350px)]">
    <el-scrollbar class="px-[10px]">
      <div class="flex flex-col gap-[30px]">
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            用户角色名称
          </div>
          <div class="text-[14px] text-[#3A3A3A]">
            {{ userRoleInfo?.name }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            用户角色介绍
          </div>
          <div class="text-[14px] text-[#3A3A3A]">
            {{ userRoleInfo?.desc }}
          </div>
        </div>
        <!-- <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            角色与用户的关系
          </div>
          <div class="text-[14px] text-[#3A3A3A]">
            {{ userRoleInfo?.relation }}
          </div>
        </div> -->
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            用户角色图片
          </div>
          <div class="flex items-center gap-5">
            <div
              class="w-[100px] h-[100px] rounded-[10px] bg-[#dedede] overflow-hidden"
            >
              <el-image
                class="w-[100px] h-[100px]"
                fit="contain"
                :src="OSS_DOMAIN + userRoleInfo?.avatar"
                :preview-src-list="[OSS_DOMAIN + userRoleInfo?.img]"
              />
            </div>
            <div
              class="w-[100px] h-[133px] rounded-[10px] bg-[#dedede] overflow-hidden"
            >
              <el-image
                class="w-[100px] h-[133px]"
                fit="contain"
                :src="OSS_DOMAIN + userRoleInfo?.img"
                :preview-src-list="[OSS_DOMAIN + userRoleInfo?.img]"
              />
            </div>
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            用户切换角色后的开场白
          </div>
          <div class="text-[14px] text-[#3A3A3A]">
            {{ userRoleInfo?.change_prolog }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            用户切换角色后的回答
          </div>
          <div class="text-[14px] text-[#3A3A3A]">
            <p
              v-for="(item, index) in userRoleInfo?.answers"
              :key="index"
              class="!mb-3"
            >
              回答{{ index + 1 }}：{{ item }}
            </p>
          </div>
        </div>

        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            使用通用好感度设置
          </div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            <el-switch
              :model-value="userRoleInfo?.reputation.is_general"
              :disabled="true"
            />
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            初始好感度
          </div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            level{{ userRoleInfo?.reputation.init_likability }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
            好感度设定
          </div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            <el-radio-group
              :model-value="userRoleInfo?.reputation.default_setting"
              :disabled="true"
            >
              <el-radio :value="true">通用好感度设置</el-radio>
              <el-radio :value="false">自定义</el-radio>
            </el-radio-group>
          </div>
        </div>
        <template
          v-for="(item, index) in userRoleInfo?.reputation.likability_setting"
          :key="index"
        >
          <div class="flex gap-[24px] leading-[24px]">
            <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
              {{
                `好感度Level${
                  index ===
                  userRoleInfo?.reputation.likability_setting.length - 1
                    ? "4~5"
                    : index + 1
                }设定`
              }}
            </div>
            <div class="text-[14px] text-[#3A3A3A]">
              {{ item }}
            </div>
          </div>
        </template>

        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
            通用初始关系设定，定义角色是用户的（）
          </div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            {{ userRoleInfo?.reputation.unattached }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[150px] text-[14px] text-[#969696] shrink-0">自称</div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            {{ userRoleInfo?.reputation.self_proclaimed || "--" }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
            对用户的称呼
          </div>
          <div class="rounded-[10px] bg-[#FFFFFF] overflow-hidden">
            {{ userRoleInfo?.reputation.other_proclaimed || "--" }}
          </div>
        </div>
        <div class="flex gap-[24px] leading-[24px]">
          <div class="w-[150px] text-[14px] text-[#969696] shrink-0">
            角色可选羁绊设定，定义角色是用户的（）
          </div>
          <div class="flex flex-col gap-[12px] bg-[#f5f5f5] p-5 rounded-2xl">
            <div
              v-for="(item, index) in userRoleInfo?.reputation?.bond_relation"
              :key="index"
              class="flex flex-col gap-[12px]"
            >
              <div class="flex gap-[24px] leading-[24px]">
                <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                  羁绊关系
                </div>
                <div class="overflow-hidden">
                  {{ item.relation }}
                </div>
              </div>
              <div class="flex gap-[24px] leading-[24px]">
                <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                  自称
                </div>
                <div class="rounded-[10px] overflow-hidden">
                  {{ item.self_proclaimed || "--" }}
                </div>
              </div>
              <div class="flex gap-[24px] leading-[24px]">
                <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                  对用户的称呼
                </div>
                <div class="rounded-[10px] overflow-hidden">
                  {{ item.other_proclaimed || "--" }}
                </div>
              </div>
              <div class="flex gap-[24px] leading-[24px]">
                <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                  好感度羁绊值双满设定
                </div>
                <el-radio-group
                  :model-value="item.default_setting"
                  :disabled="true"
                >
                  <el-radio :value="true">通用好感度设置</el-radio>
                  <el-radio :value="false">自定义</el-radio>
                </el-radio-group>
              </div>
              <div class="flex gap-[24px] leading-[24px]">
                <div class="w-[100px] text-[14px] text-[#969696] shrink-0">
                  双满设定
                </div>
                <div class="overflow-hidden">
                  {{ item.max_level || "--" }}
                </div>
              </div>
              <el-divider
                v-if="
                  index !== userRoleInfo?.reputation?.bond_relation.length - 1
                "
              />
            </div>
          </div>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script lang="ts" setup>
import { TableItemType } from "../../utils/type";
const OSS_DOMAIN = import.meta.env.VITE_OSS_DOMAIN;
type UserRoleInfoType = TableItemType["extra"]["user_agents"][number];

defineOptions({
  name: "UserRoleInfo"
});

const props = defineProps({
  userRoleInfo: {
    type: Object as () => UserRoleInfoType
  }
});
</script>

<style></style>
