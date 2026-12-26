import React, { useState } from 'react';
import { Button, Input, Popconfirm, Select, Upload, message } from 'antd';
import {
  DeleteOutlined,
  EyeInvisibleOutlined,
  HolderOutlined,
  LoadingOutlined,
  PlusOutlined,
  SyncOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import ResumeAvatar from './ResumeAvatar';
import { blankEducation, blankProject, blankWork, SCHOOL_TAG_OPTIONS, uid } from './types';
import type {
  BasicInfo,
  CustomSection,
  EducationItem,
  ProjectItem,
  ResumeData,
  ResumeSectionKey,
  SectionSlot,
  WorkItem,
} from './types';
import './ResumeEditor.css';

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (next: ResumeData) => void;
}

type ListKey = 'educations' | 'works' | 'projects';
type DropPos = 'top' | 'bottom';

function reorderById<T extends { id: string }>(items: T[], dragId: string, overId: string, pos: DropPos): T[] | null {
  const from = items.findIndex((it) => it.id === dragId);
  const targetIdx = items.findIndex((it) => it.id === overId);
  if (from < 0 || targetIdx < 0) return null;
  const rest = items.filter((it) => it.id !== dragId);
  const adjusted = targetIdx > from ? targetIdx - 1 : targetIdx;
  const insertAt = pos === 'bottom' ? adjusted + 1 : adjusted;
  if (insertAt === from) return null;
  return [...rest.slice(0, insertAt), items[from], ...rest.slice(insertAt)];
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="re-field">
      <span className="re-label">{label}</span>
      {children}
    </div>
  );
}

interface EntryDragProps {
  dragging: boolean;
  dropPos: DropPos | null;
  onHandleDragStart: (e: React.DragEvent) => void;
  onHandleDragEnd: () => void;
  onCardDragOver: (e: React.DragEvent) => void;
  onCardDrop: (e: React.DragEvent) => void;
}

function EntryCard({
  title,
  onDelete,
  drag,
  children,
}: {
  title: string;
  onDelete: () => void;
  drag?: EntryDragProps;
  children: React.ReactNode;
}) {
  const dropCls = drag?.dropPos ? ` drop-${drag.dropPos}` : '';
  return (
    <div
      className={`re-entry${drag?.dragging ? ' is-dragging' : ''}${dropCls}`}
      onDragOver={drag?.onCardDragOver}
      onDrop={drag?.onCardDrop}
    >
      <div className="re-entry-head">
        <span className="re-entry-name">{title || '未填写'}</span>
        <div className="re-entry-tools">
          {drag && (
            <span
              className="re-drag-handle"
              draggable
              title="按住拖动调整顺序"
              onDragStart={drag.onHandleDragStart}
              onDragEnd={drag.onHandleDragEnd}
            >
              <HolderOutlined />
            </span>
          )}
          <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={onDelete}>
            删除
          </Button>
        </div>
      </div>
      {children}
    </div>
  );
}

function DragHandle({ onDragStart, onDragEnd }: { onDragStart: (e: React.DragEvent) => void; onDragEnd: () => void }) {
  return (
    <span className="re-drag-handle" draggable title="按住拖动调整顺序" onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <HolderOutlined />
    </span>
  );
}

export default function ResumeEditor({ data, onChange }: ResumeEditorProps) {
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [sectionDrag, setSectionDrag] = useState<SectionSlot | null>(null);
  const [sectionOver, setSectionOver] = useState<{ slot: SectionSlot; pos: DropPos } | null>(null);
  const [entryDrag, setEntryDrag] = useState<{ list: ListKey; id: string } | null>(null);
  const [entryOver, setEntryOver] = useState<{ list: ListKey; id: string; pos: DropPos } | null>(null);

  const setBasic = (key: keyof BasicInfo, value: string) => {
    const basic: BasicInfo = { ...data.basic };
    basic[key] = value;
    onChange({ ...data, basic });
  };

  const handleAvatarUpload = async (file: File) => {
    const yipei = (window as any).__yipei;
    if (typeof yipei?.upload === 'function') {
      try {
        setAvatarUploading(true);
        const url: string = await yipei.upload(file);
        setBasic('avatarUrl', url);
        message.success('头像已上传');
      } catch {
        message.error('上传失败，请重试');
      } finally {
        setAvatarUploading(false);
      }
    } else {
      setBasic('avatarUrl', URL.createObjectURL(file));
      message.info('当前环境暂不支持上传，已先用本地图片预览，发布后即可真正上传');
    }
  };

  const addEdu = () => onChange({ ...data, educations: [...data.educations, blankEducation()] });
  const updateEdu = (id: string, patch: Partial<EducationItem>) =>
    onChange({ ...data, educations: data.educations.map((it) => (it.id === id ? { ...it, ...patch } : it)) });
  const removeEdu = (id: string) =>
    onChange({ ...data, educations: data.educations.filter((it) => it.id !== id) });

  const addWork = () => onChange({ ...data, works: [...data.works, blankWork()] });
  const updateWork = (id: string, patch: Partial<WorkItem>) =>
    onChange({ ...data, works: data.works.map((it) => (it.id === id ? { ...it, ...patch } : it)) });
  const removeWork = (id: string) =>
    onChange({ ...data, works: data.works.filter((it) => it.id !== id) });

  const addProject = () => onChange({ ...data, projects: [...data.projects, blankProject()] });
  const updateProject = (id: string, patch: Partial<ProjectItem>) =>
    onChange({ ...data, projects: data.projects.map((it) => (it.id === id ? { ...it, ...patch } : it)) });
  const removeProject = (id: string) =>
    onChange({ ...data, projects: data.projects.filter((it) => it.id !== id) });

  const toggleSection = (key: ResumeSectionKey) => {
    onChange({
      ...data,
      hiddenSections: data.hiddenSections.includes(key)
        ? data.hiddenSections.filter((k) => k !== key)
        : [...data.hiddenSections, key],
    });
  };

  const addCustom = () => {
    const c: CustomSection = { id: uid(), title: '', content: '' };
    onChange({
      ...data,
      customs: [...data.customs, c],
      sectionOrder: [...data.sectionOrder, `custom:${c.id}`],
    });
  };
  const updateCustom = (id: string, patch: Partial<CustomSection>) =>
    onChange({ ...data, customs: data.customs.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  const removeCustom = (id: string) =>
    onChange({
      ...data,
      customs: data.customs.filter((c) => c.id !== id),
      sectionOrder: data.sectionOrder.filter((s) => s !== `custom:${id}`),
    });

  const clearDragState = () => {
    setSectionDrag(null);
    setSectionOver(null);
    setEntryDrag(null);
    setEntryOver(null);
  };

  const onSectionDragStart = (slot: SectionSlot) => (e: React.DragEvent) => {
    setSectionDrag(slot);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', slot);
  };

  const onSectionDragOver = (slot: SectionSlot) => (e: React.DragEvent) => {
    if (!sectionDrag) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (sectionDrag === slot) {
      if (sectionOver) setSectionOver(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const pos: DropPos = e.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom';
    if (!sectionOver || sectionOver.slot !== slot || sectionOver.pos !== pos) {
      setSectionOver({ slot, pos });
    }
  };

  const onSectionDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (sectionDrag && sectionOver) {
      const order = data.sectionOrder;
      const from = order.indexOf(sectionDrag);
      const targetIdx = order.indexOf(sectionOver.slot);
      if (from >= 0 && targetIdx >= 0) {
        const rest = order.filter((s) => s !== sectionDrag);
        const adjusted = targetIdx > from ? targetIdx - 1 : targetIdx;
        const insertAt = sectionOver.pos === 'bottom' ? adjusted + 1 : adjusted;
        if (insertAt !== from) {
          onChange({ ...data, sectionOrder: [...rest.slice(0, insertAt), sectionDrag, ...rest.slice(insertAt)] });
        }
      }
    }
    clearDragState();
  };

  const entryDragProps = (list: ListKey, id: string): EntryDragProps => ({
    dragging: entryDrag?.id === id,
    dropPos:
      entryDrag && entryOver && entryOver.list === list && entryOver.id === id && entryDrag.id !== id
        ? entryOver.pos
        : null,
    onHandleDragStart: (e) => {
      setEntryDrag({ list, id });
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', id);
    },
    onHandleDragEnd: clearDragState,
    onCardDragOver: (e) => {
      if (!entryDrag || entryDrag.list !== list) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (entryDrag.id === id) {
        if (entryOver) setEntryOver(null);
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const pos: DropPos = e.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom';
      if (!entryOver || entryOver.id !== id || entryOver.pos !== pos) {
        setEntryOver({ list, id, pos });
      }
    },
    onCardDrop: (e) => {
      e.preventDefault();
      if (entryDrag && entryOver && entryOver.list === entryDrag.list) {
        const dragId = entryDrag.id;
        const pos = entryOver.pos;
        if (list === 'educations') {
          const next = reorderById(data.educations, dragId, entryOver.id, pos);
          if (next) onChange({ ...data, educations: next });
        } else if (list === 'works') {
          const next = reorderById(data.works, dragId, entryOver.id, pos);
          if (next) onChange({ ...data, works: next });
        } else {
          const next = reorderById(data.projects, dragId, entryOver.id, pos);
          if (next) onChange({ ...data, projects: next });
        }
      }
      clearDragState();
    },
  });

  const sectionHead = (key: ResumeSectionKey, title: string, extra?: React.ReactNode) => (
    <div className="re-sec-head">
      <DragHandle onDragStart={onSectionDragStart(key)} onDragEnd={clearDragState} />
      <h3 className="re-sec-title">{title}</h3>
      <div className="re-sec-tools">
        {extra}
        <Button size="small" type="text" icon={<EyeInvisibleOutlined />} onClick={() => toggleSection(key)}>
          移除模块
        </Button>
      </div>
    </div>
  );

  const sectionOffInner = (key: ResumeSectionKey, title: string) => (
    <div className="re-sec-off-row">
      <span className="re-sec-off-label">「{title}」未添加，简历中不展示</span>
      <div className="re-sec-tools">
        <DragHandle onDragStart={onSectionDragStart(key)} onDragEnd={clearDragState} />
        <Button size="small" type="dashed" icon={<PlusOutlined />} onClick={() => toggleSection(key)}>
          添加模块
        </Button>
      </div>
    </div>
  );

  const wrapSection = (key: ResumeSectionKey, inner: React.ReactNode, off?: boolean) => {
    const dropPos =
      sectionDrag && sectionDrag !== key && sectionOver?.slot === key ? sectionOver.pos : null;
    const dropCls = dropPos ? ` drop-${dropPos}` : '';
    return (
      <section
        className={`re-sec${off ? ' re-sec-off' : ''}${sectionDrag === key ? ' is-dragging' : ''}${dropCls}`}
        onDragOver={onSectionDragOver(key)}
        onDrop={onSectionDrop}
      >
        {inner}
      </section>
    );
  };

  const textSection = (key: ResumeSectionKey, title: string, value: string, rows: number, placeholder: string) => {
    const off = data.hiddenSections.includes(key);
    return wrapSection(
      key,
      off ? (
        sectionOffInner(key, title)
      ) : (
        <>
          {sectionHead(key, title)}
          <Field label={`${title}（支持 Markdown：- 无序列表、1. 有序列表、**加粗**）`}>
            <Input.TextArea
              rows={rows}
              value={value}
              placeholder={placeholder}
              onChange={(e) => onChange({ ...data, [key]: e.target.value } as ResumeData)}
            />
          </Field>
        </>
      ),
      off
    );
  };

  const chipsSection = (key: 'skills' | 'hobbies', title: string, placeholder: string) => {
    const off = data.hiddenSections.includes(key);
    const list = key === 'skills' ? data.skills : data.hobbies;
    return wrapSection(
      key,
      off ? (
        sectionOffInner(key, title)
      ) : (
        <>
          {sectionHead(key, title)}
          <Field label={`${title}（每行一个，兼容 - 列表写法）`}>
            <Input.TextArea
              rows={4}
              value={list.join('\n')}
              placeholder={placeholder}
              onChange={(e) =>
                onChange({
                  ...data,
                  [key]: e.target.value.split('\n').map((s) => s.replace(/^[-*•]\s+/, '')),
                } as ResumeData)
              }
            />
          </Field>
        </>
      ),
      off
    );
  };

  const customBlock = (c: CustomSection) => {
    const slot: SectionSlot = `custom:${c.id}`;
    const dropPos = sectionDrag && sectionDrag !== slot && sectionOver?.slot === slot ? sectionOver.pos : null;
    const dropCls = dropPos ? ` drop-${dropPos}` : '';
    return (
      <section
        className={`re-sec${sectionDrag === slot ? ' is-dragging' : ''}${dropCls}`}
        onDragOver={onSectionDragOver(slot)}
        onDrop={onSectionDrop}
      >
        <div className="re-sec-head">
          <DragHandle onDragStart={onSectionDragStart(slot)} onDragEnd={clearDragState} />
          <Input
            className="re-custom-title"
            bordered={false}
            value={c.title}
            placeholder="模块标题（如：校园经历、语言能力、实习经历）"
            onChange={(e) => updateCustom(c.id, { title: e.target.value })}
          />
          <div className="re-sec-tools">
            <Popconfirm title="移除后将删除该模块及其内容" okText="移除" cancelText="取消" onConfirm={() => removeCustom(c.id)}>
              <Button size="small" type="text" icon={<EyeInvisibleOutlined />}>
                移除模块
              </Button>
            </Popconfirm>
          </div>
        </div>
        <Field label="内容（支持 Markdown：- 无序列表、1. 有序列表、**加粗**、表格）">
          <Input.TextArea
            rows={4}
            value={c.content}
            placeholder={'- 组织 3 届校园编程马拉松\n- 「互联网+」创新创业大赛 校级银奖'}
            onChange={(e) => updateCustom(c.id, { content: e.target.value })}
          />
        </Field>
      </section>
    );
  };

  const renderOrderedSection = (key: ResumeSectionKey): React.ReactNode => {
    if (key === 'education') {
      const off = data.hiddenSections.includes('education');
      return wrapSection(
        key,
        off ? (
          sectionOffInner(key, '教育经历')
        ) : (
          <>
            {sectionHead(
              key,
              '教育经历',
              <Button type="dashed" size="small" icon={<PlusOutlined />} onClick={addEdu}>
                添加
              </Button>
            )}
            {data.educations.length === 0 && <p className="re-empty">还没有教育经历，点右上角「添加」开始填写</p>}
            {data.educations.map((edu) => (
              <EntryCard key={edu.id} title={edu.school} onDelete={() => removeEdu(edu.id)} drag={entryDragProps('educations', edu.id)}>
                <div className="re-row">
                  <Field label="学校">
                    <Input value={edu.school} placeholder="同济大学" onChange={(e) => updateEdu(edu.id, { school: e.target.value })} />
                  </Field>
                  <Field label="专业">
                    <Input value={edu.major} placeholder="软件工程" onChange={(e) => updateEdu(edu.id, { major: e.target.value })} />
                  </Field>
                </div>
                <div className="re-row">
                  <Field label="学历">
                    <Input value={edu.degree} placeholder="本科" onChange={(e) => updateEdu(edu.id, { degree: e.target.value })} />
                  </Field>
                  <Field label="时间">
                    <Input
                      value={edu.period}
                      placeholder="2016.09 - 2020.06"
                      onChange={(e) => updateEdu(edu.id, { period: e.target.value })}
                    />
                  </Field>
                </div>
                <Field label="学校标签（可选，点选或输入自定义）">
                  <Select
                    mode="tags"
                    value={edu.tags}
                    placeholder="985、211、双一流 等"
                    options={SCHOOL_TAG_OPTIONS.map((t) => ({ value: t, label: t }))}
                    tokenSeparators={[',', '，']}
                    onChange={(v) => updateEdu(edu.id, { tags: v })}
                  />
                </Field>
                <Field label="备注（选填，支持 Markdown：换行、**加粗**、- 列表）">
                  <Input.TextArea
                    rows={3}
                    value={edu.desc}
                    placeholder={'GPA、奖学金、核心课程等\n\n- 连续三年获校级一等奖学金\n- **GPA 3.8 / 4.0**'}
                    onChange={(e) => updateEdu(edu.id, { desc: e.target.value })}
                  />
                </Field>
              </EntryCard>
            ))}
          </>
        ),
        off
      );
    }
    if (key === 'work') {
      const off = data.hiddenSections.includes('work');
      return wrapSection(
        key,
        off ? (
          sectionOffInner(key, '工作经历')
        ) : (
          <>
            {sectionHead(
              key,
              '工作经历',
              <Button type="dashed" size="small" icon={<PlusOutlined />} onClick={addWork}>
                添加
              </Button>
            )}
            {data.works.length === 0 && <p className="re-empty">还没有工作经历，点右上角「添加」开始填写</p>}
            {data.works.map((w) => (
              <EntryCard key={w.id} title={w.company} onDelete={() => removeWork(w.id)} drag={entryDragProps('works', w.id)}>
                <div className="re-row">
                  <Field label="公司">
                    <Input value={w.company} placeholder="云启科技" onChange={(e) => updateWork(w.id, { company: e.target.value })} />
                  </Field>
                  <Field label="职位">
                    <Input
                      value={w.position}
                      placeholder="高级前端工程师"
                      onChange={(e) => updateWork(w.id, { position: e.target.value })}
                    />
                  </Field>
                </div>
                <div className="re-row">
                  <Field label="时间">
                    <Input value={w.period} placeholder="2022.07 - 至今" onChange={(e) => updateWork(w.id, { period: e.target.value })} />
                  </Field>
                  <Field label="地点（选填）">
                    <Input value={w.location} placeholder="上海" onChange={(e) => updateWork(w.id, { location: e.target.value })} />
                  </Field>
                </div>
                <Field label="工作内容（支持 Markdown：- 无序列表、1. 有序列表、**加粗**、表格）">
                  <Input.TextArea
                    rows={5}
                    value={w.detail}
                    placeholder={'- 负责核心平台的前端架构与性能优化\n- 主导 XX 系统重构，首屏耗时降低 **60%**'}
                    onChange={(e) => updateWork(w.id, { detail: e.target.value })}
                  />
                </Field>
              </EntryCard>
            ))}
          </>
        ),
        off
      );
    }
    if (key === 'project') {
      const off = data.hiddenSections.includes('project');
      return wrapSection(
        key,
        off ? (
          sectionOffInner(key, '项目经历')
        ) : (
          <>
            {sectionHead(
              key,
              '项目经历',
              <Button type="dashed" size="small" icon={<PlusOutlined />} onClick={addProject}>
                添加
              </Button>
            )}
            {data.projects.length === 0 && <p className="re-empty">还没有项目经历，点右上角「添加」开始填写</p>}
            {data.projects.map((p) => (
              <EntryCard key={p.id} title={p.name} onDelete={() => removeProject(p.id)} drag={entryDragProps('projects', p.id)}>
                <div className="re-row">
                  <Field label="项目名称">
                    <Input value={p.name} placeholder="实时数据看板引擎" onChange={(e) => updateProject(p.id, { name: e.target.value })} />
                  </Field>
                  <Field label="担任角色">
                    <Input value={p.role} placeholder="技术负责人" onChange={(e) => updateProject(p.id, { role: e.target.value })} />
                  </Field>
                </div>
                <div className="re-row">
                  <Field label="时间">
                    <Input
                      value={p.period}
                      placeholder="2023.03 - 2024.01"
                      onChange={(e) => updateProject(p.id, { period: e.target.value })}
                    />
                  </Field>
                  <Field label="链接（选填）">
                    <Input
                      value={p.link}
                      placeholder="github.com/yourname/project"
                      onChange={(e) => updateProject(p.id, { link: e.target.value })}
                    />
                  </Field>
                </div>
                <Field label="项目描述（支持 Markdown：- 无序列表、1. 有序列表、**加粗**、表格）">
                  <Input.TextArea
                    rows={5}
                    value={p.detail}
                    placeholder={'- 基于 React + ECharts 的可视化搭建引擎\n\n| 指标 | 结果 |\n| --- | --- |\n| 首屏耗时 | 0.9s |'}
                    onChange={(e) => updateProject(p.id, { detail: e.target.value })}
                  />
                </Field>
              </EntryCard>
            ))}
          </>
        ),
        off
      );
    }
    if (key === 'awards') {
      return textSection(
        key,
        '荣誉奖项',
        data.awards,
        4,
        '**国家奖学金**（2021）\n- 全国大学生数学建模竞赛 省一等奖\n- 校级一等奖学金（连续三年）'
      );
    }
    if (key === 'skills') {
      return chipsSection(key, '技能特长', '- React / Redux\n- TypeScript\n- Node.js');
    }
    if (key === 'certs') {
      return textSection(
        key,
        '资格证书',
        data.certs,
        4,
        '- CET-6（580 分）\n- 软考「软件设计师」（中级）\n- 机动车驾驶证（C1）'
      );
    }
    if (key === 'hobbies') {
      return chipsSection(key, '兴趣爱好', '- 长跑（半程马拉松）\n- 摄影\n- 桌游');
    }
    if (key === 'evaluation') {
      const off = data.hiddenSections.includes('evaluation');
      return wrapSection(
        key,
        off ? (
          sectionOffInner(key, '自我评价')
        ) : (
          <>
            {sectionHead(key, '自我评价')}
            <Input.TextArea
              rows={5}
              value={data.evaluation}
              placeholder={'**5 年前端经验**，擅长 ...\n\n- 沟通协作能力强\n- 性能优化经验丰富'}
              onChange={(e) => onChange({ ...data, evaluation: e.target.value })}
            />
          </>
        ),
        off
      );
    }
    return null;
  };

  return (
    <div className="re-editor">
      <section className="re-sec">
        <h3 className="re-sec-title solo">基本信息</h3>
        <div className="re-avatar-row">
          <ResumeAvatar seed={data.basic.avatarSeed} url={data.basic.avatarUrl} size={56} />
          <div className="re-avatar-main">
            <Input
              value={data.basic.avatarUrl}
              placeholder="头像图片链接（选填，留空则使用随机头像）"
              onChange={(e) => setBasic('avatarUrl', e.target.value)}
            />
            <Upload accept="image/*" showUploadList={false} beforeUpload={(file) => { void handleAvatarUpload(file); return false; }}>
              <Button icon={avatarUploading ? <LoadingOutlined /> : <UploadOutlined />}>上传图片</Button>
            </Upload>
            <Button icon={<SyncOutlined />} onClick={() => setBasic('avatarSeed', uid())}>
              换一个
            </Button>
          </div>
        </div>
        <div className="re-row">
          <Field label="姓名">
            <Input value={data.basic.name} placeholder="李清言" onChange={(e) => setBasic('name', e.target.value)} />
          </Field>
          <Field label="求职意向">
            <Input
              value={data.basic.jobIntent}
              placeholder="高级前端工程师"
              onChange={(e) => setBasic('jobIntent', e.target.value)}
            />
          </Field>
        </div>
        <div className="re-row">
          <Field label="电话">
            <Input value={data.basic.phone} placeholder="138-0000-0000" onChange={(e) => setBasic('phone', e.target.value)} />
          </Field>
          <Field label="邮箱">
            <Input
              value={data.basic.email}
              placeholder="name@example.com"
              onChange={(e) => setBasic('email', e.target.value)}
            />
          </Field>
        </div>
        <div className="re-row">
          <Field label="所在城市">
            <Input value={data.basic.city} placeholder="上海 · 徐汇" onChange={(e) => setBasic('city', e.target.value)} />
          </Field>
          <Field label="工作年限">
            <Input
              value={data.basic.workYears}
              placeholder="5 年经验"
              onChange={(e) => setBasic('workYears', e.target.value)}
            />
          </Field>
        </div>
        <Field label="GitHub / 个人主页（选填）">
          <Input
            value={data.basic.github}
            placeholder="github.com/yourname"
            onChange={(e) => setBasic('github', e.target.value)}
          />
        </Field>
      </section>

      {data.sectionOrder.map((slot) => {
        if (slot.startsWith('custom:')) {
          const c = data.customs.find((x) => x.id === slot.slice(7));
          return c ? customBlock(c) : null;
        }
        return renderOrderedSection(slot as ResumeSectionKey);
      })}

      <Button block type="dashed" icon={<PlusOutlined />} onClick={addCustom}>
        添加自定义模块
      </Button>
    </div>
  );
}
