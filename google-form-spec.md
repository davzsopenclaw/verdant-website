# Verdant Tuition Enquiry - Google Form Specification

## Form URL (in progress)
Form is being created in David's Google Drive (davzclawde@gmail.com)

## Form Structure

### Header
- **Title:** Verdant Tuition Enquiry
- **Description (EN):** Thank you for your interest in Verdant! Please fill in your details below and we will contact you within 24 hours to arrange a trial lesson.
- **Description (CN):** 感谢您对竹成的关注！请填写以下信息，我们会在24小时内联系您安排试课。

### Questions (All Required)

1. **Parent/Guardian Name 家长姓名** ✅ (Created)
   - Type: Short answer
   - Required: Yes

2. **Student Name 学生姓名** ✅ (Created)
   - Type: Short answer
   - Required: Yes

3. **Student's Grade Level 学生年级** 🔄 (In Progress)
   - Type: Multiple choice
   - Options:
     - Primary 5-6 小学高年级 ✅
     - Secondary 1-2 中一中二 ✅
     - Secondary 3-4 中三中四 (O Level) ❌
     - JC 1-2 高一高二 (A Level) ❌
     - Olympiad Preparation 奥赛培训 ❌
   - Required: Yes

4. **Subject(s) Interested 感兴趣的科目** ❌ (Not Created)
   - Type: Checkboxes (multiple selection)
   - Options:
     - Chemistry 化学
     - Biology 生物
     - Both 两科都要
   - Required: Yes

5. **WhatsApp/Contact Number 联系电话** ❌ (Not Created)
   - Type: Short answer
   - Description: Include country code 请附国际区号 (e.g., +65, +86)
   - Required: Yes

6. **Preferred Contact Time 希望联系时间** ❌ (Not Created)
   - Type: Multiple choice
   - Options:
     - Morning 上午 (9am-12pm)
     - Afternoon 下午 (12pm-6pm)
     - Evening 晚上 (6pm-9pm)
     - Any time 任何时间都可以
   - Required: No

7. **How did you find us? 您从哪里了解到我们?** ❌ (Not Created)
   - Type: Multiple choice
   - Options:
     - XiaoHongShu 小红书
     - Friend referral 朋友介绍
     - Search engine 搜索引擎
     - Other 其他
   - Required: No

8. **Additional Message 其他留言** ❌ (Not Created)
   - Type: Paragraph
   - Description: Any specific requirements or questions? 有什么特别要求或问题吗?
   - Required: No

## After Form Creation

1. **Rename the form** in Google Drive to "Verdant Tuition Enquiry"
2. **Publish** the form (click Publish button)
3. **Get the form link** and add to website
4. **Set up email notifications** in Settings > Responses

## Integration with Website

Add this to the website's contact section:
```html
<a href="[FORM_URL]" target="_blank" class="btn btn-primary">
  Fill in Enquiry Form / 填写咨询表格
</a>
```

Or embed the form directly:
```html
<iframe src="[FORM_URL_EMBED]" width="100%" height="800" frameborder="0">Loading…</iframe>
```

---

*Created by Jesse on 2026-02-02*
