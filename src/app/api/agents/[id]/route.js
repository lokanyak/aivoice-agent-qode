import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const [agent] = await sql`
      SELECT 
        a.*,
        COUNT(c.id) as total_calls,
        COUNT(CASE WHEN DATE(c.started_at) = CURRENT_DATE THEN 1 END) as calls_today,
        MAX(c.started_at) as last_call
      FROM agents a
      LEFT JOIN calls c ON a.id = c.agent_id
      WHERE a.id = ${id}
      GROUP BY a.id
    `;

    if (!agent) {
      return Response.json({ error: 'Agent not found' }, { status: 404 });
    }

    return Response.json({
      agent: {
        ...agent,
        last_call: agent.last_call ? new Date(agent.last_call).toISOString() : null,
        total_calls: parseInt(agent.total_calls),
        calls_today: parseInt(agent.calls_today)
      }
    });

  } catch (error) {
    console.error('Error fetching agent:', error);
    return Response.json({ error: 'Failed to fetch agent' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { name, description, system_prompt, languages, status } = body;

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramCount = 0;

    if (name !== undefined) {
      updates.push(`name = $${++paramCount}`);
      values.push(name);
    }
    if (description !== undefined) {
      updates.push(`description = $${++paramCount}`);
      values.push(description);
    }
    if (system_prompt !== undefined) {
      updates.push(`system_prompt = $${++paramCount}`);
      values.push(system_prompt);
    }
    if (languages !== undefined) {
      updates.push(`languages = $${++paramCount}`);
      values.push(languages);
    }
    if (status !== undefined) {
      updates.push(`status = $${++paramCount}`);
      values.push(status);
    }

    if (updates.length === 0) {
      return Response.json({ error: 'No fields to update' }, { status: 400 });
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE agents 
      SET ${updates.join(', ')}
      WHERE id = $${++paramCount}
      RETURNING *
    `;

    const [agent] = await sql(query, values);

    if (!agent) {
      return Response.json({ error: 'Agent not found' }, { status: 404 });
    }

    return Response.json({ agent });

  } catch (error) {
    console.error('Error updating agent:', error);
    return Response.json({ error: 'Failed to update agent' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const [agent] = await sql`
      DELETE FROM agents 
      WHERE id = ${id}
      RETURNING *
    `;

    if (!agent) {
      return Response.json({ error: 'Agent not found' }, { status: 404 });
    }

    return Response.json({ message: 'Agent deleted successfully' });

  } catch (error) {
    console.error('Error deleting agent:', error);
    return Response.json({ error: 'Failed to delete agent' }, { status: 500 });
  }
}